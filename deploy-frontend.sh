#!/bin/bash

# Deploy Frontend to Vercel
# Make sure you have Vercel CLI installed: npm install -g vercel

echo "🚀 Deploying Movie Explorer Frontend..."
echo ""

# Build the project
echo "📦 Building frontend..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed!"
    exit 1
fi

echo "✅ Build successful!"
echo ""

# Deploy to Vercel
echo "🌐 Deploying to Vercel..."
vercel --prod

echo ""
echo "✅ Deployment complete!"
echo "📝 Don't forget to update API URLs in Login.jsx and Register.jsx"
