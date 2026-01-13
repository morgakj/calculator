class ShoppingCart:
    purchase_limit = 5000

    def __init__(self, balance):
        self.balance = balance

    def purchase(self, product_name, amount):
        if amount > self.balance:
            return "Insufficient balance"
        elif amount > self.purchase_limit:
            return f"You have reached your purchase limit of ₦{self.purchase_limit:,}"
        else:
            self.balance -= amount
            print("Transaction successful")
            return f"Purchased {product_name} for ₦{amount:,}"

    def check_balance(self):
        return f"Remaining balance: ₦{self.balance:,}"


# Create two different customers
justice = ShoppingCart(25000)
yusuf = ShoppingCart(25000)

print(justice.purchase("Cornflakes", 700))
print(yusuf.purchase("Jean trouser", 1500))
print(justice.purchase("Canvas shoe", 4000))
print(justice.purchase("Boxers", 4000))
print(yusuf.purchase("Timberland", 5000))

print(justice.check_balance())
print(yusuf.check_balance())