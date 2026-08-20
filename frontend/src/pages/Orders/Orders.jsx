import "./Orders.css";
import { useEffect, useState } from "react";

const images = import.meta.glob(
  "../../assets/*",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

function getImage(imageName) {
  if (!imageName) return "";

  // If MongoDB already contains a complete URL
  if (
    imageName.startsWith("http://") ||
    imageName.startsWith("https://") ||
    imageName.startsWith("data:")
  ) {
    return imageName;
  }

  const imagePath = Object.keys(images).find(
    (path) => path.endsWith(`/${imageName}`)
  );

  return imagePath ? images[imagePath] : imageName;
}

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const savedOrders =
      JSON.parse(localStorage.getItem("orders")) || [];

    setOrders([...savedOrders].reverse());
  }, []);

  return (
    <div className="orders-page">

      <div className="orders-header">
        <h1>My Orders</h1>

        <p>
          Track your coffee orders and view your order history.
        </p>
      </div>

      <div className="orders-container">

        {orders.length === 0 ? (

          <div className="no-orders">
            <h2>No Orders Yet</h2>

            <p>
              You haven't placed any orders yet.
            </p>
          </div>

        ) : (

          orders.map((order, index) => (

            <div
              className="order-card"
              key={order.id || order._id || index}
            >

              {/* ORDER HEADER */}

              <div className="order-top">

                <div>
                  <h3>
                    Order #{order.id || order._id}
                  </h3>

                  <p>
                    {order.date}
                  </p>
                </div>

                <span className="order-status">
                  {order.status || "Processing"}
                </span>

              </div>

              {/* ORDER ITEMS */}

              <div className="order-items">

                {order.items?.map((item, itemIndex) => {

                  const itemId =
                    item.id ||
                    item._id ||
                    item.product?._id ||
                    itemIndex;

                  const itemName =
                    item.name ||
                    item.product?.name ||
                    "Coffee";

                  const itemImage =
                    item.image ||
                    item.product?.image ||
                    "";

                  const itemPrice =
                    item.price ??
                    item.product?.price ??
                    0;

                  const quantity =
                    item.quantity || 1;

                  return (
                    <div
                      className="order-item"
                      key={itemId}
                    >

                      <div className="order-item-info">

                        <div className="order-item-image">
                          <img
                            src={getImage(itemImage)}
                            alt={itemName}
                          />
                        </div>

                        <div className="order-item-details">

                          <h4>
                            {itemName}
                          </h4>

                          <p>
                            ₹{itemPrice} × {quantity}
                          </p>

                        </div>

                      </div>

                      <strong className="order-item-total">
                        ₹{itemPrice * quantity}
                      </strong>

                    </div>
                  );
                })}

              </div>

              {/* ORDER FOOTER */}

              <div className="order-bottom">

                <div>
                  <span>Payment</span>

                  <strong>
                    {order.paymentMethod || "Online"}
                  </strong>
                </div>

                <div>
                  <span>Total</span>

                  <strong>
                    ₹{order.total || 0}
                  </strong>
                </div>

              </div>

            </div>

          ))
        )}

      </div>

    </div>
  );
}

export default Orders;