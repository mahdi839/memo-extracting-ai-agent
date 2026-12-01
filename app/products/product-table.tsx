import { prisma } from '@/lib/prisma'

export default async function ProductTable() {
    const products = await prisma.product.findMany({
        include:{category:true},
        orderBy:{createdAt:"desc"}
    })
    if(products.length === 0){
        return <p className='text-gray-500'>No Products Found</p>
    }
  return (
    <table className="w-full border-collapse text-left text-sm">
      <thead>
        <tr className="border-b-2">
          <th className="p-3">Name</th>
          <th className="p-3">SKU</th>
          <th className="p-3">Category</th>
          <th className="p-3 text-right">Price</th>
          <th className="p-3 text-right">Quantity</th>
          <th className="p-3">Source</th>
        </tr>
      </thead>
      <tbody>
        {products.map((product) => (
          <tr key={product.id} className="border-b">
            <td className="p-3 font-medium">{product.name}</td>
            <td className="p-3">{product.sku ?? "—"}</td>
            <td className="p-3">{product.category?.name ?? "Uncategorized"}</td>
            <td className="p-3 text-right">{product.price}</td>
            <td className="p-3 text-right">
              {product.quantity} {product.unit}
            </td>
            <td className="p-3">{product.source}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
