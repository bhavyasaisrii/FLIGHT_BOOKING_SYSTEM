@echo off
echo ========================================
echo   SkyBook Flight Booking - Java Version
echo ========================================
echo.
echo Starting the application...
echo.

REM Check if Maven is installed
where mvn >nul 2>nul
if %errorlevel% neq 0 (
    echo ERROR: Maven is not installed or not in PATH
    echo Please install Maven from https://maven.apache.org/
    pause
    exit /b 1
)

REM Check Java version
java -version 2>&1 | findstr /i "version" >nul
if %errorlevel% neq 0 (
    echo ERROR: Java is not installed or not in PATH
    echo Please install Java 17 or higher
    pause
    exit /b 1
)

echo Building the project...
call mvn clean install -DskipTests

if %errorlevel% neq 0 (
    echo.
    echo ERROR: Build failed!
    pause
    exit /b 1
)

echo.
echo ========================================
echo   Build Successful!
echo ========================================
echo.
echo Starting Spring Boot application...
echo.
echo Application will be available at:
echo   http://localhost:8080
echo.
echo H2 Database Console:
echo   http://localhost:8080/h2-console
echo.
echo Press Ctrl+C to stop the application
echo ========================================
echo.

call mvn spring-boot:run

pause
