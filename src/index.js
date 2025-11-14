import Alpine from 'alpinejs'

Alpine.data('dropdown', () => ({
    init() {
        // This code will be executed before Alpine
        // initializes the rest of the component.
    }
}))

window.Alpine = Alpine
 
Alpine.start()