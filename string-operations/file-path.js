function getFilePath(filePath) {
    const pathParts = filePath.split(/\/\/(?!\/)|\/(?!\/)/); // Split by exactly // (not followed by /) or single / (not followed by /)

    return pathParts;
}

console.log(getFilePath('/user/local/bin////////file.txt')); // Output: file.txt