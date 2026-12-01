
pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build and Deploy') {
            steps {
                sh '''
                    cd /home/addweb/projects/employee-management
                    docker compose up -d --build
                '''
            }
        }

        stage('Verify Deployment') {
            steps {
                sh '''
                    docker ps
                    curl -f http://localhost:6767/
                '''
            }
        }
    }

    post {
        success {
            echo 'Employee Management System deployed successfully!'
        }
        failure {
            echo 'Deployment failed. Check the Jenkins console output.'
        }
    }
}

