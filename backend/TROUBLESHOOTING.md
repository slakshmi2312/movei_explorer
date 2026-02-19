# Database Connection Troubleshooting

## Common Issues and Solutions

### 1. Connection Failed Error

**Symptoms:**
- Error: "Database connection failed"
- Error code: ECONNREFUSED or ETIMEDOUT

**Solutions:**

#### Check Port Number
Aiven MySQL uses port **14184**, not 3306. Verify in `backend/.env`:
```env
DB_PORT=14184
```

#### Check SSL Configuration
Aiven requires SSL connections. The `db.js` file should include:
```javascript
ssl: {
  rejectUnauthorized: true,
}
```

#### Verify Credentials
Check `backend/.env` file contains:
```env
DB_HOST=mysql-38d40bfd-slakshmi-92c7.b.aivencloud.com
DB_USER=avnadmin
DB_PASSWORD=AVNS_GpbmmzqC-0sku2EBj4e
DB_NAME=defaultdb
DB_PORT=14184
```

### 2. Test Database Connection

Run the test script:
```bash
cd backend
npm run test-db
```

This will show detailed connection information and help identify the issue.

### 3. Verify Aiven MySQL is Running

1. Log into Aiven Console
2. Check your MySQL service status
3. Ensure the service is running and not paused

### 4. Check Network/Firewall

- Ensure your IP is allowed in Aiven firewall rules
- Check if your network allows outbound connections to Aiven

### 5. Common Error Codes

| Error Code | Meaning | Solution |
|------------|---------|----------|
| ECONNREFUSED | Connection refused | Check port number, verify service is running |
| ETIMEDOUT | Connection timeout | Check network/firewall, verify hostname |
| ER_ACCESS_DENIED | Access denied | Check username/password |
| ENOTFOUND | Hostname not found | Verify DB_HOST is correct |
| SSL errors | SSL connection issue | Ensure SSL config is present |

### 6. Manual Connection Test

You can test the connection manually using MySQL client:
```bash
mysql -h mysql-38d40bfd-slakshmi-92c7.b.aivencloud.com \
      -P 14184 \
      -u avnadmin \
      -p \
      defaultdb
```

### 7. Verify .env File Location

Ensure `.env` file is in the `backend/` folder:
```
backend/
  ├── .env          ← Must be here
  ├── server.js
  └── db.js
```

### 8. Check Environment Variables are Loaded

Add this to `db.js` temporarily to verify:
```javascript
console.log('DB_HOST:', process.env.DB_HOST);
console.log('DB_PORT:', process.env.DB_PORT);
console.log('DB_USER:', process.env.DB_USER);
console.log('DB_NAME:', process.env.DB_NAME);
```

## Still Having Issues?

1. Check Aiven dashboard for service status
2. Verify credentials in Aiven console
3. Check Aiven logs for connection attempts
4. Try connecting from a different network
5. Contact Aiven support if service appears down
