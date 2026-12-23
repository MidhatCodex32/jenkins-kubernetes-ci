pipeline {
    agent any

    options {
        skipDefaultCheckout()
        disableConcurrentBuilds()
    }

    triggers {
        pollSCM('H/2 * * * *')
    }

    stages {

        stage('Git Checkout') {
            steps {
                checkout scm
                sh 'git log -1 --oneline'
            }
        }

        stage('Build') {
            steps {
                sh 'npm ci'
                sh 'npm run build'
            }
        }

        stage('Automated Testing') {
            steps {
                sh 'mkdir -p reports'
                sh 'npm test -- --reporter=default --reporter=junit --outputFile.junit=reports/junit.xml'
            }
            post {
                always {
                    junit 'reports/junit.xml'
                }
            }
        }

        stage('Quality Check') {
            steps {
                sh 'npm run lint'
            }
        }

        stage('Docker Image') {
            steps {
                sh 'docker version'
                sh 'docker build -t sample-ci-app:ci-${BUILD_NUMBER} .'
                sh 'docker images sample-ci-app'
            }
        }

        stage('Docker Deployment') {
            steps {
                sh '''
                    docker rm -f sample-ci-app || true

                    docker run -d \
                      --name sample-ci-app \
                      --restart unless-stopped \
                      -p 8087:80 \
                      sample-ci-app:ci-${BUILD_NUMBER}

                    docker ps
                '''
            }
        }
    }

    post {
        success {
            echo 'CI/CD Pipeline Completed Successfully!'
        }

        failure {
            echo 'Pipeline Failed. Check Build Logs.'
        }
    }
}