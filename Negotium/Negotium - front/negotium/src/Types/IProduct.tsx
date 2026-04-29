export type Product = {
    id: number,
    SKU: string,
    name: string,
    description: string,
    categoryName: string,
    typeName: string,
    status: string,
    costPrice: number,
    markup: number,
    salePrice: number,
    images: string[],
    createdAt: Date,
    updatedAt: Date
}