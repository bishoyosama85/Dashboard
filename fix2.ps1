Get-ChildItem -Path src -Filter *.tsx -Recurse | ForEach-Object {
    $content = Get-Content $_.FullName
    $content = $content -replace 'hover:text-gray-900 dark:text-white', 'hover:text-gray-900 dark:hover:text-white'
    $content = $content -replace 'hover:text-gray-500 dark:text-gray-400', 'hover:text-gray-500 dark:hover:text-gray-400'
    $content | Set-Content $_.FullName
}
