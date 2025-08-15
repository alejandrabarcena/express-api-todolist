# GET
Invoke-RestMethod -Uri "http://localhost:5000/todos" -Method GET

# POST
$body = @{ title = "Tarea desde script" } | ConvertTo-Json
Invoke-RestMethod -Uri "http://localhost:5000/todos" -Method POST -ContentType "application/json" -Body $body

# PUT (ajusta el ID)
$update = @{ title = "Tarea desde script (editada)"; completed = $true } | ConvertTo-Json
Invoke-RestMethod -Uri "http://localhost:5000/todos/3" -Method PUT -ContentType "application/json" -Body $update

# DELETE (ajusta el ID)
Invoke-RestMethod -Uri "http://localhost:5000/todos/3" -Method DELETE
