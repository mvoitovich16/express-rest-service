$baseUrl = "http://localhost:4000"

Write-Host "== 1. Create user ==" -ForegroundColor Cyan
$userBody = @{
  email = "defense.user@example.com"
  name = "Defense User"
  password = "pass123"
  salt = "salt123"
} | ConvertTo-Json

$user = Invoke-RestMethod -Method Post -Uri "$baseUrl/users" -ContentType "application/json" -Body $userBody
$userId = $user.id
$user | ConvertTo-Json -Depth 5

Write-Host "`n== 2. Create post ==" -ForegroundColor Cyan
$postBody = @{
  title = "Defense post"
  text = "Post for lab defense"
  userId = $userId
} | ConvertTo-Json

$post = Invoke-RestMethod -Method Post -Uri "$baseUrl/posts" -ContentType "application/json" -Body $postBody
$postId = $post.id
$post | ConvertTo-Json -Depth 5

Write-Host "`n== 3. Create comment ==" -ForegroundColor Cyan
$commentBody = @{
  text = "Great post!"
  userId = $userId
  postId = $postId
} | ConvertTo-Json

$comment = Invoke-RestMethod -Method Post -Uri "$baseUrl/comments" -ContentType "application/json" -Body $commentBody
$commentId = $comment.id
$comment | ConvertTo-Json -Depth 5

Write-Host "`n== 4. Check relations ==" -ForegroundColor Cyan
Write-Host "GET /users/$userId/posts"
Invoke-RestMethod -Method Get -Uri "$baseUrl/users/$userId/posts" | ConvertTo-Json -Depth 5

Write-Host "GET /posts/$postId/user"
Invoke-RestMethod -Method Get -Uri "$baseUrl/posts/$postId/user" | ConvertTo-Json -Depth 5

Write-Host "GET /comments/$commentId/post"
Invoke-RestMethod -Method Get -Uri "$baseUrl/comments/$commentId/post" | ConvertTo-Json -Depth 5

Write-Host "`n== 5. Delete user (cascade) ==" -ForegroundColor Yellow
Invoke-RestMethod -Method Delete -Uri "$baseUrl/users/$userId"
Write-Host "User deleted: $userId"

Write-Host "`n== 6. Verify cascade deletion ==" -ForegroundColor Yellow
Write-Host "GET /posts/$postId (expect 404)"
try {
  Invoke-RestMethod -Method Get -Uri "$baseUrl/posts/$postId" | ConvertTo-Json -Depth 5
} catch {
  Write-Host "Post not found (OK)"
}

Write-Host "GET /comments/$commentId (expect 404)"
try {
  Invoke-RestMethod -Method Get -Uri "$baseUrl/comments/$commentId" | ConvertTo-Json -Depth 5
} catch {
  Write-Host "Comment not found (OK)"
}

Write-Host "`nDemo completed successfully." -ForegroundColor Green
