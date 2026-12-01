
pipeline {
    agent any

    tools {
        nodejs 'Node22'
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
                echo 'Source code checked out successfully'
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm ci'
            }
        }

        stage('Build') {
            steps {
                bat 'npm run build'
            }
        }

        stage('Test') {
            steps {
                bat 'npm test'
            }
        }

        stage('Deploy') {
            steps {
                powershell '''
                    $env:PORT = "3001"

                    $app = Start-Process -FilePath "node" `
                        -ArgumentList "server.js" `
                        -PassThru -WindowStyle Hidden

                    try {
                        Start-Sleep -Seconds 5

                        $response = Invoke-WebRequest `
                            -Uri "http://localhost:3001/health"

                        if ($response.StatusCode -ne 200) {
                            throw "Deployment health check failed"
                        }

                        Write-Host "Deployment health check successful"
                    }
                    finally {
                        Stop-Process -Id $app.Id -Force `
                            -ErrorAction SilentlyContinue
                    }
                '''
            }
        }
    }

    post {
        success {
            echo 'CI/CD Pipeline completed successfully!'
        }

        failure {
            echo 'CI/CD Pipeline failed. Check the console output.'
        }
    }
}
