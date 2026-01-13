def calculator():
    print("morgakj calculator")
    print("operations:+ - / * //")


    num1 = float(input("enter the first number:"))
    operator =input("enter operator:(+ - * / // %) ")
    num2 =float(input("enter the the second number:"))

    if operator == "+":
        
       result = num1 + num2
    elif operator == "*":
        result =num1 * num2
    elif operator == "-":
        result =num1 - num2
    elif operator == "%":
        result = num1 % num2
    elif operator == "//":
        result =num1 // num2
    elif operator == "/":
        if num2 != 0:
            result = num1 / num2
        else:
            result = "Error! Division by zero."
    else:
        result = "Invalid operator."
    print(f"Result:{result}")
calculator()

    
    
        

