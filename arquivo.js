function mascara_cep()
        { var cep_formatado = document.getElementById("cep").value
            if (cep_formatado[2]!=".")
            {
                if (cep_formatado[2]!=undefined)
                {
                    document.getElementById("cep").value=cep_formatado.slice(0,2)+"."+cep_formatado[2];
                }
            }
        
            if (cep_formatado[6]!="-")
            {
                if(cep_formatado[6]!=undefined)
                {
                    document.getElementById("cep").value=cep_formatado.slice(0,6)+"-"+cep_formatado[6]
                }
            }

        }

function mascara_cpf()
        { var cpf_formatado = document.getElementById("cpf").value
            if (cpf_formatado[3]!=".")
            {
                if (cpf_formatado[3]!=undefined)
                {
                    document.getElementById("cpf").value=cpf_formatado.slice(0,3)+"."+cpf_formatado[3];
                }
            }
        
            if (cpf_formatado[7]!=".")
            {
                if(cpf_formatado[7]!=undefined)
                {
                    document.getElementById("cpf").value=cpf_formatado.slice(0,7)+"."+cpf_formatado[7]
                }
            }

            if (cpf_formatado[11]!=".")
            {
                if(cpf_formatado[11]!=undefined)
                {
                    document.getElementById("cpf").value=cpf_formatado.slice(0,11)+"."+cpf_formatado[11]
                }
            }

        }

function mascara_telefone ()
        {
         var tel = document.getElementById("telefone").value
            console.log(tel)
          tel=tel.slice(0,14)
            console.log(tel)
          document.getElementById("telefone").value=tel
     tel=document.getElementById("telefone").value.slice(0,10)
            console.log(tel)
           
            var tel_formatado = document.getElementById("telefone").value
            if (tel_formatado[0]!="(")
            {
                if(tel_formatado[0]!=undefined)
                {
                    document.getElementById("telefone").value="("+tel_formatado[0];
                }
            }

            if (tel_formatado[3]!=")")
            {
                if(tel_formatado[3]!=undefined)
                {
                    document.getElementById("telefone").value=tel_formatado.slice(0,3)+")"+tel_formatado[3]
                }
            }

            if (tel_formatado[9]!="-")
            {
                if(tel_formatado[9]!=undefined)
                {
                    document.getElementById("telefone").value=tel_formatado.slice(0,9)+"-"+tel_formatado[9]
                }
            }
        }

let cnpj = document.getElementById("cnpj")

cnpj.addEventListener("input",()=>{
    let CNPJ = document.getElementById("cnpj").value
    CNPJ = CNPJ.slice(0,18)
    document.getElementById("cnpj").value = CNPJ
    if (CNPJ[2]!=".")
    {

      if (CNPJ[2]!= undefined){
        document.getElementById("cnpj").value = CNPJ.slice(0,2)+"."+CNPJ[2]}
    }

    if (CNPJ[6]!=".")
    {

      if (CNPJ[6]!= undefined){
        document.getElementById("cnpj").value = CNPJ.slice(0,6)+"."+CNPJ[6]}
    }

    if (CNPJ[10]!="/")
    {

      if (CNPJ[10]!= undefined){
        document.getElementById("cnpj").value = CNPJ.slice(0,10)+"/"+CNPJ[10]}
    }

    if (CNPJ[15]!="-")
    {

      if (CNPJ[15]!= undefined){
        document.getElementById("cnpj").value = CNPJ.slice(0,15)+"-"+CNPJ[15]}
    }
})

codigo.addEventListener("input",()=>{
    let CODIGO = document.getElementById("codigo").value
    CODIGO = CODIGO.slice(0,18)
    document.getElementById("codigo").value = CODIGO
    if (CODIGO[2]!="_")
    {

      if (CODIGO[2]!= undefined){
        document.getElementById("codigo").value = CODIGO.slice(0,2)+"_"+CODIGO[2]}
    }

    if (CODIGO[5]!="/")
    {

      if (CODIGO[5]!= undefined){
        document.getElementById("codigo").value = CODIGO.slice(0,5)+"//"+CODIGO[5]}
    }

    if (CODIGO[10]!="-")
    {

      if (CODIGO[10]!= undefined){
        document.getElementById("codigo").value = CODIGO.slice(0,10)+"-"+CODIGO[10]}
    }

    if (CODIGO[14]!=".")
    {

      if (CODIGO[14]!= undefined){
        document.getElementById("codigo").value = CODIGO.slice(0,14)+"."+CODIGO[14]}
    }

    if (CODIGO[16]!=".")
    {

      if (CODIGO[16]!= undefined){
        document.getElementById("codigo").value = CODIGO.slice(0,16)+"."+CODIGO[16]}
    }
})