Get-ChildItem -Path src -Filter *.tsx -Recurse | ForEach-Object {
    if ($_.Name -eq "Header.tsx") { return }
    $content = Get-Content $_.FullName
    $content = $content -replace '(?<!dark:)text-white', 'text-gray-900 dark:text-white'
    $content = $content -replace '(?<!dark:)text-gray-400', 'text-gray-500 dark:text-gray-400'
    $content = $content -replace '(?<!dark:)text-gray-100', 'text-gray-900 dark:text-gray-100'
    $content | Set-Content $_.FullName
}
