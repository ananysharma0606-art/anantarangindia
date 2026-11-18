import React, { useState } from 'react';
import { Order, OrderStatus } from '@/types/domain';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatRupee } from '@/lib/utils';
import { Truck, CheckCircle2, Clock, PackageCheck } from 'lucide-react';
import { useToast } from '@/components/ui/Toast';

interface OrdersTableProps {
  orders: Order[];
  onStatusChange?: (orderId: string, newStatus: OrderStatus) => void;
}

const statusBadgeVariant = (status: OrderStatus) => {
  switch (status) {
    case 'Delivered':
      return 'success';
    case 'Shipped via SpeedPost':
      return 'accent';
    case 'Quality Passed':
    case 'Processing in Workshop':
      return 'outline';
    default:
      return 'default';
  }
};

export const OrdersTable: React.FC<OrdersTableProps> = ({ orders, onStatusChange }) => {
  const { showToast } = useToast();
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const handleShip = async (orderId: string) => {
    setUpdatingId(orderId);
    try {
      if (onStatusChange) {
        onStatusChange(orderId, 'Shipped via SpeedPost');
      }
      showToast('Order marked as shipped via Panipat Postal Hub', 'success');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDeliver = async (orderId: string) => {
    setUpdatingId(orderId);
    try {
      if (onStatusChange) {
        onStatusChange(orderId, 'Delivered');
      }
      showToast('Order confirmed as delivered. Payout queued for settlement.', 'success');
    } finally {
      setUpdatingId(null);
    }
  };

  if (orders.length === 0) {
    return (
      <div className="text-center py-12 border border-hairline rounded bg-surface">
        <PackageCheck className="w-10 h-10 text-muted mx-auto mb-3" strokeWidth={1.5} />
        <p className="font-serif text-lg text-ink">No orders yet</p>
        <p className="text-sm text-muted mt-1">Orders placed for your workshop will appear here.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto border border-hairline rounded bg-surface">
      <table className="w-full text-left text-sm font-sans border-collapse">
        <thead>
          <tr className="border-b border-hairline bg-background/50 text-xs font-semibold text-muted uppercase tracking-wider">
            <th className="py-3.5 px-4">Order ID & Date</th>
            <th className="py-3.5 px-4">Customer & City</th>
            <th className="py-3.5 px-4">Items</th>
            <th className="py-3.5 px-4">Gross Total</th>
            <th className="py-3.5 px-4">Net Payout (93%)</th>
            <th className="py-3.5 px-4">Status</th>
            <th className="py-3.5 px-4 text-right">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-hairline">
          {orders.map((order) => {
            const dateStr = new Date(order.createdAt).toLocaleDateString('en-IN', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
            });

            return (
              <tr key={order.id} className="hover:bg-background/40 transition-colors">
                <td className="py-4 px-4 align-top">
                  <div className="font-mono text-xs font-semibold text-ink">{order.id}</div>
                  <div className="text-xs text-muted mt-0.5">{dateStr}</div>
                </td>
                <td className="py-4 px-4 align-top">
                  <div className="font-medium text-ink">{order.shippingAddress.fullName}</div>
                  <div className="text-xs text-muted">
                    {order.shippingAddress.city}, {order.shippingAddress.state} ({order.shippingAddress.pincode})
                  </div>
                </td>
                <td className="py-4 px-4 align-top">
                  <div className="space-y-1">
                    {order.items.length > 0 ? (
                      order.items.map((item, idx) => (
                        <div key={idx} className="text-xs text-ink truncate max-w-xs">
                          <span className="font-semibold">{item.quantity}x</span> {item.product.name}
                          {item.variant?.label && <span className="text-muted"> ({item.variant.label})</span>}
                        </div>
                      ))
                    ) : (
                      <span className="text-xs text-muted">Custom Handloom Commission</span>
                    )}
                  </div>
                </td>
                <td className="py-4 px-4 align-top font-medium text-ink">
                  {formatRupee(order.buyerTotal)}
                </td>
                <td className="py-4 px-4 align-top font-semibold text-emerald-700">
                  {formatRupee(order.makerPayout)}
                </td>
                <td className="py-4 px-4 align-top">
                  <Badge variant={statusBadgeVariant(order.status)}>
                    {order.status}
                  </Badge>
                </td>
                <td className="py-4 px-4 align-top text-right">
                  {order.status === 'Processing in Workshop' || order.status === 'Quality Passed' ? (
                    <Button
                      variant="outline"
                      size="sm"
                      isLoading={updatingId === order.id}
                      onClick={() => handleShip(order.id)}
                      className="text-xs"
                    >
                      <Truck className="w-3.5 h-3.5 mr-1" />
                      Ship
                    </Button>
                  ) : order.status === 'Shipped via SpeedPost' ? (
                    <Button
                      variant="secondary"
                      size="sm"
                      isLoading={updatingId === order.id}
                      onClick={() => handleDeliver(order.id)}
                      className="text-xs"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 mr-1 text-emerald-600" />
                      Delivered
                    </Button>
                  ) : (
                    <span className="text-xs text-muted flex items-center justify-end">
                      <Clock className="w-3.5 h-3.5 mr-1 text-muted" /> Settled
                    </span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
