# Database Keys Rotation Guide

This document outlines the process for rotating database credentials and API keys for AtconCMS.

## When to Rotate Keys

- **Regular Schedule**: Every 90 days as a security best practice
- **Security Breach**: Immediately if credentials are compromised
- **Team Changes**: When team members with access leave
- **Compliance**: As required by your organization's security policy

## Rotation Process

### 1. Database Credentials Rotation

#### Step 1: Create New Database User
```sql
-- Connect to PostgreSQL as superuser
CREATE USER new_cms_user WITH PASSWORD 'new_secure_password';
GRANT ALL PRIVILEGES ON DATABASE your_database_name TO new_cms_user;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO new_cms_user;
```

#### Step 2: Update Environment Variables
Update `.env.local`:
```env
DB_USER=new_cms_user
DB_PASSWORD=new_secure_password
```

#### Step 3: Test New Credentials
```bash
npm run dev
# Verify the application works with new credentials
```

#### Step 4: Remove Old User
```sql
-- After confirming new credentials work
DROP USER old_cms_user;
```

### 2. Password Rotation (Same User)

If you want to keep the same username:

```sql
-- Connect to PostgreSQL
ALTER USER your_current_user WITH PASSWORD 'new_secure_password';
```

Then update `.env.local` with the new password.

### 3. SSL Certificate Rotation

If using SSL for database connections:

1. Obtain new SSL certificates from your database provider
2. Update certificate paths in your configuration
3. Update `DB_SSL` settings if needed
4. Restart the application

### 4. Best Practices

#### Password Requirements
- Minimum 16 characters
- Mix of uppercase, lowercase, numbers, and special characters
- Avoid common words or patterns
- Use a password manager to generate and store

#### Secure Storage
```bash
# Never commit .env.local to version control
echo ".env.local" >> .gitignore

# Use environment-specific files
.env.local          # Local development
.env.production     # Production (stored securely)
```

#### Environment Variables in Production

For production deployments:

**Vercel:**
```bash
vercel env add DB_USER
vercel env add DB_PASSWORD
```

**Docker:**
```bash
docker run -e DB_USER=user -e DB_PASSWORD=pass atconcms
```

**Kubernetes:**
```yaml
apiVersion: v1
kind: Secret
metadata:
  name: db-credentials
type: Opaque
data:
  db-user: <base64-encoded-user>
  db-password: <base64-encoded-password>
```

### 5. Rotation Checklist

- [ ] Generate new credentials
- [ ] Update `.env.local` (development)
- [ ] Update production environment variables
- [ ] Test application functionality
- [ ] Update documentation
- [ ] Revoke old credentials
- [ ] Notify team members
- [ ] Document rotation date
- [ ] Schedule next rotation

### 6. Emergency Rotation

If credentials are compromised:

1. **Immediately** change the password:
   ```sql
   ALTER USER cms_user WITH PASSWORD 'emergency_new_password';
   ```

2. Update all environments simultaneously

3. Review access logs:
   ```sql
   -- Check recent connections
   SELECT * FROM pg_stat_activity WHERE usename = 'cms_user';
   ```

4. Consider creating a new user and migrating

5. Audit all database changes during the compromise period

### 7. Monitoring

Set up alerts for:
- Failed login attempts
- Unusual database activity
- Certificate expiration (if using SSL)

### 8. Documentation

Keep a secure record of:
- Rotation dates
- Who performed the rotation
- Any issues encountered
- Next scheduled rotation date

## Automation

Consider automating key rotation:

```javascript
// Example script: rotate-db-password.js
const { Client } = require('pg');
const crypto = require('crypto');

async function rotatePassword() {
  const newPassword = crypto.randomBytes(32).toString('hex');
  const client = new Client({ /* admin credentials */ });
  
  await client.connect();
  await client.query(`ALTER USER cms_user WITH PASSWORD '${newPassword}'`);
  await client.end();
  
  // Update secrets manager
  console.log('Password rotated successfully');
}
```

## Support

For questions or issues with key rotation, contact your security team or database administrator.

---

**Last Updated**: December 1, 2025  
**Next Review Date**: March 1, 2026
