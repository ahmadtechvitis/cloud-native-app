pipeline {
    agent any
 
    stages {
 
        stage('Checkout') {
            steps {
                git branch: 'main', url: 'https://github.com/ahmadtechvitis/cloud-native-app.git'
            }
        }
 
        stage('Install Dependencies') {
            steps {
                sh 'cd backend && npm install'
            }
        }
 
        stage('Run Tests') {
            steps {
                sh 'cd backend && npm test'
            }
        }
 
        stage('Build Docker Image') {
            steps {
                sh 'docker build -t user-app ./backend'
            }
        }
 
        stage('Deploy to Staging') {
            steps {
                sh '''
                docker stop staging || true
                docker rm staging || true
                docker run -d --name staging -p 3001:3000 user-app
                '''
            }
        }
 
        stage('Manual Approval') {
            steps {
                input "Approve deployment to production?"
            }
        }
 
        stage('Deploy to Production') {
            steps {
                sh '''
                docker stop production || true
                docker rm production || true
                docker run -d --name production -p 3000:3000 user-app
                '''
            }
        }
    }
}
