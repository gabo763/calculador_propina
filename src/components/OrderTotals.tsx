import { useMemo } from "react"
import type { OrderItem } from "../types"
import { formatCurrency } from "../helper"

type OrderContentsProps = {
    order: OrderItem[],
    tip: number,
    placeOrder: () => void

}

function OrderTotals({order, tip, placeOrder}: OrderContentsProps) {

    const subtotalAmount = useMemo(() => order.reduce((total, item) => total + (item.quantity * item.price), 0), [order])
    const tipAmount = useMemo(() => subtotalAmount * tip , [tip, order])
    const totalAmount = useMemo(() => subtotalAmount + tipAmount , [tip, order])

  return (
    <>
      <div className="space-y-3">
        <h2 className="font-black text-2xl">Totales</h2>
        <p className="text-2xl">Subtotal: {' '}
            <span className="font-bold"> {formatCurrency(subtotalAmount)}</span>
        </p>
        <p className="text-2xl">Propina: {' '}
            <span className="font-bold"> {formatCurrency(tipAmount)}</span>
        </p>
        <p className="text-2xl font-black">Total: {' '}
            <span className="font-bold"> {formatCurrency(totalAmount)}</span>            
        </p> 
      </div>
      <button className="w-full bg-black p-3 uppercase text-white font-bold mt-10 disabled:opacity-10"
        disabled={totalAmount === 0}
        onClick={placeOrder}
      >
        Guardar Orden
      </button>
    </>
  )
}

export default OrderTotals
