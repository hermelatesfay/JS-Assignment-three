        //operators
        //>=
    let procurementTonnage = 750;
    let tonnage = 1000;

    let isValid = procurementTonnage >= tonnage;

    console.log(isValid);

    
    //strictness check
    let costStr = '5000';
    let costNum = 5000;

    //==
    let check1 = (costStr == costNum);
    console.log(check1);

    //===
    let check2 = (costStr === costNum);
    console.log(check2);

    //It is safer because it avoids bugs when processing data


    //&& operator
    let dealerNamelength = 6;
    let costUgX = 12000;

    let isvalid = (dealerNamelength >= 2) && (costUgX >= 10000);
    
    console.log(isvalid);


    //Date logging
    //Date() object
    const date = new Date();
    // console.log(date);

    let d = date.getDate();
    //console.log(d);

    let M = date.getMonth()+1;
     //console.log(M);

    let y = date.getFullYear();
    //console.log(y);

    let h = date.getHours();
    //console.log(h);

    let m = date.getMinutes();
    //console.log(m);

    let s = date.getSeconds();
    //console.log(s);

    //Human-readable sale receipt timestamp
    console.log("Sale on:",d,'/',M,'/',y," ",h,':',M,':',s);