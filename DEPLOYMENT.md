# 🚀 Heroku Deployment Guide

## Prerequisites

1. **Heroku Account**: Create a free account at [heroku.com](https://heroku.com)
2. **Heroku CLI**: Install from [devcenter.heroku.com/articles/heroku-cli](https://devcenter.heroku.com/articles/heroku-cli)
3. **Git**: Ensure your project is in a Git repository

## Step-by-Step Deployment

### 1. Login to Heroku
```bash
heroku login
```

### 2. Create a Heroku App
```bash
heroku create your-app-name
# Example: heroku create contact-manager-app-2025
```

### 3. Set Environment Variables
```bash
heroku config:set CONNECTION_STRING="your_mongodb_connection_string"
heroku config:set ACCESS_TOKEN_SECRET="your_jwt_secret_key"
```

**Example:**
```bash
heroku config:set CONNECTION_STRING="mongodb+srv://admin:password@cluster.mongodb.net/mycontacts-backend"
heroku config:set ACCESS_TOKEN_SECRET="your_super_secret_jwt_key_here"
```

### 4. Deploy to Heroku
```bash
git add .
git commit -m "Add frontend and prepare for deployment"
git push heroku main
```

### 5. Open Your App
```bash
heroku open
```

## Environment Variables Needed

| Variable | Description | Example |
|----------|-------------|---------|
| `CONNECTION_STRING` | MongoDB connection URI | `mongodb+srv://user:pass@cluster.mongodb.net/dbname` |
| `ACCESS_TOKEN_SECRET` | JWT secret for token signing | `your_super_secret_jwt_key_here` |
| `PORT` | Port number (automatically set by Heroku) | `5000` |

## MongoDB Atlas Setup (Recommended)

1. **Create MongoDB Atlas Account**: [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
2. **Create a Cluster**: Choose the free tier
3. **Create Database User**: Add username and password
4. **Whitelist IP Addresses**: Add `0.0.0.0/0` for Heroku
5. **Get Connection String**: Copy the connection string and replace `<password>` with your actual password

## Troubleshooting

### Check Logs
```bash
heroku logs --tail
```

### Common Issues

1. **Environment Variables Not Set**
   ```bash
   heroku config
   ```

2. **Database Connection Issues**
   - Verify MongoDB Atlas IP whitelist includes `0.0.0.0/0`
   - Check connection string format
   - Ensure database user has proper permissions

3. **Build Failures**
   ```bash
   heroku logs --tail
   git push heroku main
   ```

## Local Testing Before Deployment

1. **Test the frontend locally**:
   ```bash
   npm run dev
   ```
   Visit: `http://localhost:5000`

2. **Test API endpoints**:
   - Frontend: `http://localhost:5000`
   - API: `http://localhost:5000/api`

## Post-Deployment

1. **Test the deployed app**:
   - Register a new user
   - Login
   - Create, edit, and delete contacts
   - Test all API endpoints

2. **Monitor performance**:
   ```bash
   heroku ps
   heroku logs --tail
   ```

## Domain and SSL

- Heroku provides HTTPS by default
- Your app URL: `https://your-app-name.herokuapp.com`
- Custom domain setup available in Heroku dashboard

## Scaling (Optional)

```bash
# Scale up dynos (paid plans)
heroku ps:scale web=2

# Check current dynos
heroku ps
```

## Environment Management

```bash
# List all config vars
heroku config

# Set new config var
heroku config:set NEW_VAR="value"

# Remove config var
heroku config:unset VAR_NAME
```

## Continuous Deployment

Set up automatic deployment from GitHub:
1. Go to Heroku Dashboard
2. Select your app
3. Go to "Deploy" tab
4. Connect GitHub repository
5. Enable automatic deploys from main branch

---

## 🎉 Success!

Once deployed, your Contact Manager app will be available at:
- **Frontend**: `https://your-app-name.herokuapp.com`
- **API**: `https://your-app-name.herokuapp.com/api`

The app includes:
- ✅ Modern Bootstrap-based UI
- ✅ User authentication
- ✅ Full CRUD operations for contacts
- ✅ Responsive design
- ✅ Real-time feedback and notifications
- ✅ Search functionality
- ✅ Secure JWT-based authentication