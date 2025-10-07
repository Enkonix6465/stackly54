# PowerShell script to fix FAQ translations
$filePath = "e:\54\health5\src\pages\contactus.jsx"

# Read the file content
$content = Get-Content $filePath -Raw

# Replace FAQ Answer 1
$content = $content -replace 'You can track your order status by logging into your account and visiting the "My Orders" section\. You''ll also receive email updates as your order is processed and shipped\.', '{t(''faq1Answer'')}'

# Replace FAQ Answer 2  
$content = $content -replace 'We offer standard, expedited, and express shipping\. Delivery times vary by location and shipping method, but most orders arrive within 2-7 business days\. You''ll see all options at checkout\.', '{t(''faq2Answer'')}'

# Write back to file
Set-Content $filePath -Value $content

Write-Host "FAQ translations applied successfully!"