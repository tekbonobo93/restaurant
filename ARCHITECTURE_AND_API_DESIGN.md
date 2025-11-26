# Arquitectura Técnica y Funcional: Sistema "Asados Master"

## 1. Stack Tecnológico Sugerido

Para cumplir con los requisitos de tiempo real, escalabilidad y facilidad de mantenimiento:

*   **Frontend (Cliente):** 
    *   **Framework:** React 19 (Vite).
    *   **Lenguaje:** TypeScript (para reducir errores de tipo).
    *   **UI/Estilos:** Tailwind CSS (diseño rápido y responsive).
    *   **Estado:** React Context (simple) o Zustand (si escala).
*   **Backend (Servidor):**
    *   **Runtime:** Node.js.
    *   **Framework:** Express.js (ligero) o NestJS (estructurado, recomendado para empresas).
    *   **Real-time:** Socket.io (para comunicar Caja con Cocina instantáneamente).
*   **Base de Datos:**
    *   **Motor:** PostgreSQL (Relacional, robusto para transacciones financieras).
    *   **ORM:** Prisma o TypeORM.

---

## 2. Modelo de Datos (Esquema Relacional)

Diseño de tablas clave para la base de datos SQL.

### Tabla: `products` (Menú)
| Campo | Tipo | Descripción |
| :--- | :--- | :--- |
| `id` | UUID | PK |
| `name` | VARCHAR | Nombre del plato (ej. "Arroz con Menestra") |
| `category` | ENUM | BASE, PROTEINA, EXTRA, BEBIDA, COMBO |
| `price` | DECIMAL | Precio unitario |
| `is_active` | BOOLEAN | Control de stock lógico |
| `image_url` | TEXT | Foto del plato |

### Tabla: `orders` (Cabecera del Pedido)
| Campo | Tipo | Descripción |
| :--- | :--- | :--- |
| `id` | UUID | PK |
| `status` | ENUM | NEW, PREPARING, READY, DELIVERED, CANCELLED |
| `source` | ENUM | LOCAL, WHATSAPP, PEDIDOS_YA, DELIVERY_PROPIO |
| `payment_method` | ENUM | CASH, CARD, TRANSFER |
| `table_number` | VARCHAR | Opcional, solo para local |
| `customer_data` | JSONB | { name, phone, address } |
| `total` | DECIMAL | Total a pagar |
| `created_at` | TIMESTAMP | Fecha de creación |

### Tabla: `order_items` (Detalle)
| Campo | Tipo | Descripción |
| :--- | :--- | :--- |
| `id` | UUID | PK |
| `order_id` | UUID | FK a orders |
| `product_id` | UUID | FK a products |
| `quantity` | INT | Cantidad |
| `notes` | TEXT | Notas de cocina (ej. "Sin sal") |

---

## 3. API REST & Endpoints

La comunicación entre Frontend y Backend se realiza vía HTTP REST.

### Módulo de Menú
*   `GET /api/v1/products`: Listado público del menú activo.
*   `POST /api/v1/admin/products`: Crear nuevo plato (Admin).
*   `PATCH /api/v1/admin/products/:id`: Actualizar precio/estado.

### Módulo de Pedidos (Core)
*   `POST /api/v1/orders`: Crear pedido. Recibe array de items y cliente.
    *   *Trigger:* Emite evento WebSocket `new_order` a la sala 'kitchen'.
*   `GET /api/v1/orders`: Listado para el dashboard (filtros por fecha/estado).
*   `GET /api/v1/orders/kitchen`: Listado optimizado para KDS (Solo estados NEW, PREPARING).
*   `PATCH /api/v1/orders/:id/status`: Cambio de estado (usado por Cocina y Delivery).
    *   *Trigger:* Si pasa a READY, notifica a Caja/Mesero.

---

## 4. Flujos de Usuario Detallados

### Escenario 1: Pedido en Local (Mesa)
1.  **Inicio:** El cliente llega y se sienta en la Mesa 4.
2.  **Toma de Pedido:** El mesero/cajero usa la **Tablet/POS**:
    *   Selecciona "Origen: Local".
    *   Ingresa "Mesa: 4".
    *   Agrega: "1x Arroz con Menestra (Base)", "1x Carne Asada (Proteína)", "1x Cola".
3.  **Confirmación:** Clic en "Confirmar".
    *   El sistema guarda en BD con estado `NEW`.
    *   La impresora de caja imprime el ticket de precuenta.
4.  **Cocina:** La pantalla KDS parpadea y muestra el pedido #123.
5.  **Proceso:** Cocinero da clic en "Empezar" (`PREPARING`). Al terminar, clic en "Listo" (`READY`).
6.  **Entrega:** Mesero ve en su pantalla que Mesa 4 está `READY`, recoge y entrega.

### Escenario 2: Pedido vía WhatsApp (Automatizado)
1.  **Mensaje:** Cliente escribe "Hola, quiero pedir".
2.  **Bot (n8n/Twilio):** Responde automáticamente con el menú (imagen o texto).
3.  **Selección:** Cliente escribe: "Quiero 2 combos de costilla a la Kennedy Norte".
4.  **Registro:**
    *   El Bot (o un humano validando en el chat) hace POST a `/api/v1/orders`.
    *   Payload: `{ source: 'WHATSAPP', items: [...], customer: { address: 'Kennedy...' } }`.
5.  **Sistema:** El pedido aparece automáticamente en el Dashboard y KDS etiquetado como **WHATSAPP**.
6.  **Tracking:** El sistema responde al WhatsApp del cliente: "Pedido #124 recibido. Tiempo estimado: 30 min".

### Escenario 3: Plataforma Externa (PedidosYa / UberEats)
1.  **Recepción:** Suena la tablet propietaria de PedidosYa.
2.  **Ingreso (Semi-automático):**
    *   Si hay integración API: El pedido entra directo al KDS.
    *   Si es manual: El cajero usa el botón "Origen: PedidosYa" en el POS, transcribe rápidamente los ítems y confirma.
3.  **Cocina:** Prepara el pedido priorizando por hora de llegada.
4.  **Entrega:** Cuando cocina marca `READY`, el cajero entrega el paquete al repartidor de la App y marca `DELIVERED` en el sistema.

---

## 5. Módulos de la Aplicación Web

1.  **POS (Punto de Venta):** Interfaz rápida, botones grandes, buscador. Enfocada en reducir clics.
2.  **KDS (Cocina):** Fondo oscuro o alto contraste. Letras gigantes. Solo info esencial. Timer de espera (verde -> amarillo -> rojo).
3.  **Order Manager (Dashboard):** Vista tipo Kanban o Lista para ver el flujo de todo el restaurante.
4.  **Menu Admin:** CRUD simple para activar/desactivar platos cuando se acaban los ingredientes (Menestra agotada).
5.  **Reportes:** Gráficos de barras para ventas diarias y pastel para distribución por canal (Local vs Delivery).