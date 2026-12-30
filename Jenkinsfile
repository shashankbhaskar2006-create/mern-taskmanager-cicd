pipeline {
    agent any

    environment {
        DOCKER_USER = "shashankbhaskar"
        BACKEND_IMAGE = "${DOCKER_USER}/taskmanager-backend"
        FRONTEND_IMAGE = "${DOCKER_USER}/taskmanager-frontend"
        DOCKER_CREDS = credentials('dockerhub-creds')
    }

    stages {
        stage('1. Checkout Code') {
            steps {
                checkout scm
            }
        }

        stage('2. Build & Tag Docker Images') {
            steps {
                script {
                    sh "find frontend/src -type f \\( -name '*.js' -o -name '*.jsx' \\) -exec sed -i 's|http://localhost:5000/api|/api|g' {} +"
                    sh "docker build -t ${BACKEND_IMAGE}:${BUILD_NUMBER} -t ${BACKEND_IMAGE}:latest -t taskmanager-backend:latest ./backend"
                    sh "docker build -t ${FRONTEND_IMAGE}:${BUILD_NUMBER} -t ${FRONTEND_IMAGE}:latest -t taskmanager-frontend:latest ./frontend"
                }
            }
        }

        stage('3. Push Images to Docker Hub') {
            steps {
                script {
                    sh 'echo "$DOCKER_CREDS_PSW" | docker login -u "$DOCKER_CREDS_USR" --password-stdin'
                    sh "docker push ${BACKEND_IMAGE}:${BUILD_NUMBER}"
                    sh "docker push ${BACKEND_IMAGE}:latest"
                    sh "docker push ${FRONTEND_IMAGE}:${BUILD_NUMBER}"
                    sh "docker push ${FRONTEND_IMAGE}:latest"
                }
            }
        }

        stage('4. Deploy Stack via Docker Compose') {
            steps {
                script {
                    sh "cp /opt/taskmanager-secrets/backend.env ./backend/.env"
                    sh "docker compose down --remove-orphans || true"
                    sh "docker compose up -d"
                }
            }
        }

        stage('5. Post-Deploy Cleanup') {
            steps {
                sh "docker image prune -f"
            }
        }
    }

    post {
        success {
            echo "Deployment Successful! App is live on Port 80."
        }
        failure {
            echo "Pipeline Failed! Check console output for errors."
        }
        always {
            sh "docker logout || true"
        }
    }
}
