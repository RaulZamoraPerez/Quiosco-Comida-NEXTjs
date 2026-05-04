export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USB',
  }).format(amount);
}


export function getImagePath(imagePath: string) {
  const cloudinaryBaseUrl = 'https://res.cloudinary.com';
  if (imagePath.startsWith(cloudinaryBaseUrl)) {
    return imagePath;
  }else{
     return `/products/${imagePath}.jpg`
  }

}