#!/bin/bash
# Usage: ./deploy.sh
# Requires: AWS CLI configured, Docker running

set -e

AWS_ACCOUNT_ID=$(aws sts get-caller-identity --query Account --output text)
AWS_REGION=${AWS_REGION:-"us-east-1"}
ECR_REPO="flax-tools"
ECS_CLUSTER="flax-tools-cluster"
ECS_SERVICE="flax-tools-service"
IMAGE_TAG=$(git rev-parse --short HEAD 2>/dev/null || echo "latest")
ECR_URI="$AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com/$ECR_REPO"

echo "→ Account: $AWS_ACCOUNT_ID | Region: $AWS_REGION"
echo "→ Image: $ECR_URI:$IMAGE_TAG"

# 1. Create ECR repo if it doesn't exist
aws ecr describe-repositories --repository-names $ECR_REPO --region $AWS_REGION 2>/dev/null || \
  aws ecr create-repository --repository-name $ECR_REPO --region $AWS_REGION

# 2. Login to ECR
aws ecr get-login-password --region $AWS_REGION | \
  docker login --username AWS --password-stdin "$AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com"

# 3. Build & push
docker build --platform linux/amd64 -t "$ECR_URI:$IMAGE_TAG" -t "$ECR_URI:latest" .
docker push "$ECR_URI:$IMAGE_TAG"
docker push "$ECR_URI:latest"

echo "✓ Image pushed: $ECR_URI:$IMAGE_TAG"

# 4. Force new ECS deployment (if service exists)
if aws ecs describe-services --cluster $ECS_CLUSTER --services $ECS_SERVICE --region $AWS_REGION \
  --query 'services[0].status' --output text 2>/dev/null | grep -q "ACTIVE"; then
  aws ecs update-service --cluster $ECS_CLUSTER --service $ECS_SERVICE \
    --force-new-deployment --region $AWS_REGION
  echo "✓ ECS deployment triggered"
else
  echo ""
  echo "⚠  ECS service not found yet. First-time setup steps:"
  echo "   1. Go to AWS Console → ECS → Create Cluster (Fargate)"
  echo "   2. Create Task Definition with image: $ECR_URI:latest"
  echo "      - Port 3000, 512MB RAM, 0.25 vCPU minimum"
  echo "      - Add env vars: GEMINI_API_KEY, MONGODB_URI, NEXT_PUBLIC_BASE_URL, NEXT_PUBLIC_BASE_PATH=/tools"
  echo "   3. Create Service in that cluster using the task definition"
  echo "   4. Attach an Application Load Balancer (ALB) listening on port 80/443"
  echo "   5. Then re-run this script to deploy updates"
fi
