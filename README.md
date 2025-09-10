# 🌱 Garden Simulator

A delightful, interactive garden simulator that mirrors your real garden, helping you design beds, track plant growth in real-time, and receive smart care guidance based on actual weather conditions.

## ✨ Features

- **Interactive Garden Design**: Create and customize garden beds with drag-and-drop simplicity
- **Real-time Plant Growth**: Watch your virtual plants grow based on actual planting dates
- **Weather Integration**: Smart watering recommendations based on local weather data
- **Plant Library**: Comprehensive database of vegetables, herbs, and fruits with growing guides
- **Care Reminders**: Get notified when plants need water or are ready for harvest
- **Mobile-Friendly**: Responsive design that works on all devices

## 🚀 Live Demo

Visit [Garden Simulator](https://your-cloudfront-domain.cloudfront.net) to try it out!

## 🏗️ Architecture

This project uses a modern serverless architecture:

- **Frontend**: React + TypeScript + Vite + Tailwind CSS
- **Backend**: AWS Lambda + API Gateway + DynamoDB
- **Infrastructure**: AWS CloudFormation (Infrastructure as Code)
- **Deployment**: GitHub Actions CI/CD
- **Hosting**: AWS S3 + CloudFront CDN

## 📦 Project Structure

```
garden-sim/
├── src/                    # React frontend source
│   ├── components/         # React components
│   ├── hooks/             # Custom React hooks
│   ├── store/             # Zustand state management
│   ├── types/             # TypeScript type definitions
│   ├── utils/             # Utility functions
│   └── data/              # Static data (plant types)
├── backend/               # Lambda functions
│   └── src/              # Lambda source code
├── infrastructure/        # CloudFormation templates
├── .github/workflows/     # CI/CD pipelines
└── docs/                 # Project documentation
```

## 🛠️ Development Setup

### Prerequisites

- Node.js 18+
- AWS CLI configured
- Git

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/garden-sim.git
   cd garden-sim
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:3000`

### Backend Development

1. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Deploy infrastructure** (first time only)
   ```bash
   aws cloudformation deploy \
     --template-file infrastructure/main.yaml \
     --stack-name garden-sim \
     --capabilities CAPABILITY_IAM CAPABILITY_NAMED_IAM
   ```

## 🚀 Deployment

The project uses GitHub Actions for automatic deployment:

- **Infrastructure**: Deploys when `infrastructure/` files change
- **Backend**: Deploys when `backend/` files change  
- **Frontend**: Deploys when frontend files change

### Manual Deployment

1. **Deploy Infrastructure**
   ```bash
   aws cloudformation deploy \
     --template-file infrastructure/main.yaml \
     --stack-name garden-sim \
     --capabilities CAPABILITY_IAM CAPABILITY_NAMED_IAM
   ```

2. **Build and Deploy Frontend**
   ```bash
   npm run build
   aws s3 sync dist/ s3://your-bucket-name/ --delete
   aws cloudfront create-invalidation --distribution-id YOUR_DISTRIBUTION_ID --paths "/*"
   ```

3. **Deploy Backend**
   ```bash
   cd backend
   npm run package
   aws lambda update-function-code --function-name garden-sim-gardens --zip-file fileb://lambda-deployment.zip
   ```

## 🌱 Plant Database

The simulator includes data for these plants (MVP):

**Vegetables**: Tomatoes, Lettuce, Carrots, Peppers, Cucumbers, Radishes  
**Herbs**: Basil, Cilantro, Parsley, Chives  
**Quick-growing**: Microgreens, Sprouts

Each plant includes:
- Growth stages with visual progression
- Watering frequency requirements
- Harvest timing windows
- Companion planting suggestions
- Care instructions

## 🎯 MVP Features

✅ **Completed**
- Garden bed creation and layout
- Plant library with growth stages
- Basic weather integration
- Daily watering checklist
- Growth visualization
- Harvest notifications

🔄 **In Progress**
- Real weather API integration
- Enhanced plant care system
- Growth animations

📋 **Planned**
- User accounts and garden sharing
- Advanced weather alerts
- IoT sensor integration
- Plant disease tracking

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Weather data powered by OpenWeatherMap API
- Plant growing data sourced from agricultural extension services
- Icons and illustrations from various open-source projects

---

Built with ❤️ for gardeners everywhere 🌻