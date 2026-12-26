# ShopEasy

A simple e-commerce front end built with React and Vite, deployed to Amazon S3 with GitHub Actions.

## Features
- Product grid with category filters
- Cart item counter
- Responsive layout

## Run locally
Needs Node.js 24.

```bash
npm install
npm run dev
```

`npm run build` creates the production files in `dist/`.

## Deployment
Every push to `main` builds the app and uploads `dist/` to S3 (see `.github/workflows/deploy.yml`).

### One-time AWS setup
1. Create an S3 bucket.
2. Enable **Static website hosting**, with `index.html` as both the index and error document.
3. Turn off Block Public Access for this bucket and add a bucket policy:

```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Principal": "*",
    "Action": "s3:GetObject",
    "Resource": "arn:aws:s3:::BUCKET_NAME/*"
  }]
}
```

4. In IAM, add an OpenID Connect provider: URL `https://token.actions.githubusercontent.com`, audience `sts.amazonaws.com`.
5. Create an IAM role with this trust policy:

```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Principal": { "Federated": "arn:aws:iam::ACCOUNT_ID:oidc-provider/token.actions.githubusercontent.com" },
    "Action": "sts:AssumeRoleWithWebIdentity",
    "Condition": {
      "StringEquals": {
        "token.actions.githubusercontent.com:aud": "sts.amazonaws.com",
        "token.actions.githubusercontent.com:sub": "repo:OWNER@OWNER_ID/REPO@REPO_ID:ref:refs/heads/main"
      }
    }
  }]
}
```

Repositories created after 15 July 2026 include numeric IDs in `sub`. Find them at `https://api.github.com/repos/OWNER/REPO`: `id` is `REPO_ID`, and `owner.id` is `OWNER_ID`.

6. Give the role these permissions:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    { "Effect": "Allow", "Action": "s3:ListBucket", "Resource": "arn:aws:s3:::BUCKET_NAME" },
    { "Effect": "Allow", "Action": ["s3:PutObject", "s3:DeleteObject"], "Resource": "arn:aws:s3:::BUCKET_NAME/*" }
  ]
}
```

### GitHub setup
In **Settings → Secrets and variables → Actions → Variables**, add:

| Variable | Example |
|---|---|
| `AWS_ROLE_ARN` | `arn:aws:iam::123456789012:role/github-deploy` |
| `AWS_REGION` | `ap-south-1` |
| `S3_BUCKET` | `my-shop-bucket` |

The S3 website URL is HTTP only. For HTTPS, put CloudFront in front of the bucket.