
pipeline {
    agent any

    tools {
        nodejs 'Node22'
    }

    stages {

        // Stage 1: Retrieve source code from GitHub
        stage('Checkout') {
            steps {
                checkout scm
                echo 'Source code checked out successfully'
            }
        }

        // Stage 2: Install project dependencies
        stage('Install Dependencies') {
            steps {
                bat 'npm ci'
            }
        }

        // Stage 3: Check application syntax
        stage('Build') {
            steps {
                bat 'npm run build'
            }
        }

        // Stage 4: Execute automated tests
        stage('Test') {
            steps {
                bat 'npm test'
            }
        }

        // Stage 5: Deploy and verify application health
        stage('Deploy') {
            steps {
                powershell '''
                    $env:PORT = "3001"

                    Write-Host "Starting application deployment..."

                    $app = Start-Process -FilePath "node" `
                        -ArgumentList "server.js" `
                        -PassThru -WindowStyle Hidden

                    try {
                        Start-Sleep -Seconds 5

                        Write-Host "Checking application health..."

                        $response = Invoke-WebRequest `
                            -Uri "http://localhost:3001/health" `
                            -UseBasicParsing `
                            -TimeoutSec 10

                        if ($response.StatusCode -ne 200) {
                            throw "Deployment health check failed"
                        }

                        Write-Host "Deployment successful!"
                        Write-Host "Health endpoint returned HTTP 200"
                    }
                    finally {
                        Write-Host "Stopping temporary deployment process..."

                        Stop-Process -Id $app.Id -Force `
                            -ErrorAction SilentlyContinue
                    }
                '''
            }
        }
    }

    // Post-build actions
    post {
        success {
            echo 'CI/CD Pipeline completed successfully!'
        }

        failure {
            echo 'CI/CD Pipeline failed. Check the console output.'
        }

        always {
            echo 'Jenkins pipeline execution completed.'
        }
    }
}
