# Online Quiz Application

A responsive, interactive multiple-choice quiz built with **HTML, CSS and JavaScript** and deployed as a static website on **Amazon S3**.

**Live demo:** `http://quiz-app-bhawana-123.s3-website.ap-south-1.amazonaws.com`

## Objective
Create an interactive quiz where students answer MCQs on web development and cloud basics and get instant feedback and a final score.

## Technologies & AWS Services
- HTML5, CSS3, JavaScript (ES6)
- Git & GitHub (version control)
- **Amazon S3** – static website hosting

## Features
- 10 multiple-choice questions (HTML, CSS, JS, Git, AWS)
- Next / Previous navigation
- Instant correct / incorrect feedback (correct answer highlighted)
- Live score and progress bar
- Final score with result message
- Restart button
- Responsive layout (mobile + desktop)

## Project Structure
```
online-quiz-application/
├── index.html
├── style.css
├── script.js
├── screenshots/
└── README.md
```

## Run Locally
```bash
git clone https://github.com/YOUR_USERNAME/online-quiz-application.git
cd online-quiz-application
# open index.html in a browser (or: python3 -m http.server 8000)
```

## Screenshots
| Start | Correct answer |
|---|---|
| ![Start](screenshots/1-start.png) | ![Correct](screenshots/2-correct.png) |

| Incorrect answer | Result |
|---|---|
| ![Incorrect](screenshots/3-incorrect.png) | ![Result](screenshots/4-result.png) |

## Deployment on Amazon S3
1. Create an S3 bucket (e.g. `online-quiz-app-yourname`), region of choice.
2. Untick **Block all public access** (practice bucket only) and acknowledge.
3. Upload `index.html`, `style.css`, `script.js`.
4. **Properties → Static website hosting → Enable**, index document: `index.html`.
5. **Permissions → Bucket policy**:
```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Sid": "PublicReadGetObject",
    "Effect": "Allow",
    "Principal": "*",
    "Action": "s3:GetObject",
    "Resource": "arn:aws:s3:::YOUR_BUCKET_NAME/*"
  }]
}
```
6. Open the **Bucket website endpoint** shown under Static website hosting.

**Limitations:** S3 website endpoints serve HTTP only (use CloudFront for HTTPS); questions are hard-coded; scores are not stored.

## Future Improvements
- Timer per question
- Load questions from a JSON file / API
- Multiple categories and difficulty levels
- Save high scores with EC2 + RDS backend

## Learning Outcomes
Variables, arrays, objects, functions, conditions, DOM manipulation, event handling, Git/GitHub workflow, S3 static hosting.
