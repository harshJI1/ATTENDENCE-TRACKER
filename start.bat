@echo off
title JECRC Attendance Tracker
echo ========================================================
echo   JECRC Foundation - AI & DS Semester 1 Attendance
echo ========================================================
echo Starting local web server at http://localhost:8080 ...
start http://localhost:8080
python -m http.server 8080
pause
