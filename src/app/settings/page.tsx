'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useState } from "react";

const mockOrders = [
  { id: 'ORD001', date: '2023-10-26', total: 45.98, delivered: true, items: ['2x Apples', '1x Bread'] },
  { id: 'ORD002', date: '2023-10-24', total: 12.50, delivered: false, items: ['1x Milk'] },
  { id: 'ORD003', date: '2023-10-20', total: 88.21, delivered: true, items: ['5x Oranges', '2x Pasta', '1x Sauce'] },
];

type Order = typeof mockOrders[0];

function OrderCard({ order: initialOrder }: { order: Order }) {
    const [order, setOrder] = useState(initialOrder);

    const toggleDelivered = () => {
        setOrder(prev => ({...prev, delivered: !prev.delivered}));
    }

    return (
        <Card>
            <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle className="text-lg">Order {order.id}</CardTitle>
                        <CardDescription>Date: {order.date}</CardDescription>
                    </div>
                    <div className="text-lg font-bold">${order.total.toFixed(2)}</div>
                </div>
            </CardHeader>
            <CardContent>
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm text-muted-foreground">Items:</p>
                        <ul className="text-sm">
                            {order.items.map(item => <li key={item}>- {item}</li>)}
                        </ul>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Switch 
                            id={`delivered-${order.id}`}
                            checked={order.delivered}
                            onCheckedChange={toggleDelivered}
                        />
                        <Label htmlFor={`delivered-${order.id}`}>{order.delivered ? 'Delivered' : 'Mark as Delivered'}</Label>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}


export default function SettingsPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold tracking-tight mb-8 font-headline">Settings</h1>
      <div className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Profile</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Profile settings are not available yet. Check back later for updates.</p>
          </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Order History</CardTitle>
                <CardDescription>Manage your past orders.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {mockOrders.map(order => (
                    <OrderCard key={order.id} order={order} />
                ))}
            </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Appearance</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Theme and appearance settings are not available yet.</p>
          </CardContent>
        </Card>
         <Card>
          <CardHeader>
            <CardTitle>Notifications</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Notification preferences are not available yet.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
