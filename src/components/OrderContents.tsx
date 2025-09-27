import { formatCurrency } from "../helper/index"
import type { MenuItem, OrderItem } from "../types"

type OrderContentsProps = {
  order: OrderItem[],
    removeItem: (id : MenuItem['id']) => void
}

function OrderContents({order, removeItem}: OrderContentsProps) {
  return (
    <div>
      <h2 className='font-black text-4xl '>Consumo</h2>
      <div className="space-y-3 mt-5"> 
        {(order.map(item => (
            <div key={item.id} 
            className="flex justify-between border-t boreder-gray-300 py-5 last-of-type:border-b">
                <div>
                    <p className="font-bold text-lg">
                        {item.name} - {formatCurrency(item.price)}
                    </p>
                    <p className="font-black">
                        Cantidad: {item.quantity} - {formatCurrency(item.price * item.quantity)} 
                    </p>
                </div>

                <button className="bg-red-600 h-8 w-8 hover:bg-red-700 text-white font-bold py-1 px-3 rounded-full"
                  onClick={() => removeItem(item.id)}
                  >
                    X
                </button>
            </div>
          )))
          }
      </div>
    </div>
  )
}

export default OrderContents
