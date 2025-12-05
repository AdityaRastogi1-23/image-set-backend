
export const imagesPayload = {
  name: "Product X",
  count: 3,   
  images: [
    { url: "https://picsum.photos/seed/a/200", ready: true, error: false },   
    { url: "https://picsum.photos/200/300?grayscale", ready: false, error: true }, 
    { url: "https://picsum.photos/seed/c/200", ready: true, error: false },   
    { url: null, ready: false, error: false }
  ]
};
