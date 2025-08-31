function aplicarDesconto (valorCompra, descontoCompra){
    const valorFinal = valorCompra - descontoCompra;
    return valorFinal;
};

module.exports = {
    aplicarDesconto
}