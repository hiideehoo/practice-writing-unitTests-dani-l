let cart = [];

function addItem(item, quantity) {
    try { if ( typeof item !== "string" || quantity < 0 ) {throw new Error(`Invalid item or quantity.`);} }
        catch (err) { return err.message; }
    for (let i = 0; i < quantity; i++) { cart.push(item); }
    return cart;
}

function removeItem(item) {
    try { if ( cart.includes(item) !== true ) {throw new Error(`Item not found.`);} }
        catch (err) { return err.message; }
    let index = cart.indexOf(item);
    cart.splice(index, 1);
    return cart;
}

function getTotalItems() {
    try { if (cart.length === 0) {throw Error} }
        catch (err) {err}
            finally { if (cart.length > 0) {cart.splice(0, cart.length);} return `Cart emptied.`; }
    
}

module.exports = {addItem, removeItem, getTotalItems}