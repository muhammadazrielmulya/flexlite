
    let dataKasir = JSON.parse(localStorage.getItem("dataKasir")) || [];
    let editData = null;
   
    
    renderTable();
    
    function renderTable () {
      const tbody = document.getElementById ("tbody");
      tbody.innerHTML = "";

      let grandTotal = 0;

      dataKasir.forEach ((item, index) => {
        
        const sebelumDiskon = item.harga *item.jumlah;

        let nilaiDiskon = 0;

        if (item.diskonType === "persen") {
            nilaiDiskon = sebelumDiskon * item.diskon / 100;

        } else{
            nilaiDiskon = item.diskon;
        }
    
        const sesudahDiskon = sebelumDiskon - nilaiDiskon;
        const total = sesudahDiskon;

       
        grandTotal += total;

         tbody.innerHTML += `
        <tr>
          <td>${index +1}</td>
          <td>${item.nama}</td>
          <td>${item.harga}</td>
          <td>${item.jumlah}</td>
          <td>${sebelumDiskon}</td>
          <td>
          ${
            item.diskonType === "persen" 
            ? item.diskon + "%"     
            : item.diskon
          }
            </td>
          <td>${sesudahDiskon}</td>
          <td>${total}</td>
          
          <td>
             <button class="edit" onClick="bukaEdit(${index})">Edit</Button>
              <button class="hapus" onClick="hapusData(${index})">Hapus</Button>
            </td>
          </tr>
        `;
    

      });
      
      localStorage.setItem(
        "dataKasir",
        JSON.stringify(dataKasir)
      );
      
      
    //   document.querySelector("h4").hidden = false;
      document.getElementById("grandTotal").innerText = ` Grand Total : Rp ${grandTotal}`;
      
    }

    function bukaPop () {
        document.getElementById("popUp").style.display = "flex";
    }

    function tutupPop(){
        document.getElementById("popUp").style.display = "none";
        document.getElementById("editPop").style.display = "none";
    }

    function tambahData(){
        const nama = document.getElementById("nama").value;
        const harga = parseInt(document.getElementById("harga").value);
        const jumlah = parseInt(document.getElementById("jumlah").value);
        const diskonType = document.getElementById("diskonType").value;
        const diskon = parseInt(document.getElementById('diskon').value) || 0;

         
        if(!nama || !harga || !jumlah){

            alert("semua input harus diisi!")
            return;

           }

            if (harga <= 0) {
                alert (" harga harus lebih dari 0")
                return;
            }

            if (jumlah <= 0) {
                alert ("jumlah harus lebih dari 0")
                return;
                
            }
            if (diskon < 0) {   
                alert ("Diskon Tidak Boleh Minus")
                return; 
                
            }

            if (diskonType === "persen" && diskon > 100) {
                alert ("Diskon Maximal 100%")
                return;
                
            }
            if (diskonType === "rupiah" && diskon > harga) {
                alert("Diskon Tidak boleh melebihi harga produk")
                return;
            }

         const konfirAdd = confirm("Yakin ingin menambahkan data?");

            if(!konfirAdd){
                 return;
            }
            
        dataKasir.push ({
            nama,
            harga,
            jumlah,
            diskon,
            diskonType
        });

        clearForm();
        renderTable();
        tutupPop();
    }


    function bukaEdit (index) {
        editData = index;

        document.getElementById("editPop").style.display = "flex";
        document.getElementById("editNama").value = dataKasir[index].nama;
        document.getElementById("editHarga").value = dataKasir[index].harga;
        document.getElementById("editJumlah").value = dataKasir[index].jumlah;
        document.getElementById("editDiskon").value = dataKasir[index].diskon;
        document.getElementById("editDiskonType").value = dataKasir[index].diskonType;
    }

    function simpanEdit(){
        const nama = document.getElementById ("editNama").value;
        const harga = parseInt(document.getElementById("editHarga").value);
        const jumlah = parseInt(document.getElementById("editJumlah").value);
        const diskon = parseInt(document.getElementById("editDiskon").value);
        const diskonType = document.getElementById("editDiskonType").value;
        
        if (!nama || !harga || !jumlah) {
            alert("Semua Input Wajib Diisi!")
            return;
            
        }

        if (diskonType === "persen" && diskon > 100) {
                alert ("Diskon Max 100%")
                return;
                
            }
            if (diskonType === "rupiah" && diskon > harga) {
                alert("Diskon Tidak boleh melebihi harga produk")
                return;
            }

            const konfirUpdate = confirm("Yakin ingin mengubah data?");

            if(!konfirUpdate){
               return;
            }

        dataKasir[editData] ={
            nama,
            harga,
            jumlah,
            diskon,
            diskonType
        }

        

        renderTable();
        tutupPop();

    }

    function hapusData(index){
        const konfirmasi = confirm("yakin ingin mengahapus data?");

        if (konfirmasi) {
            dataKasir.splice(index, 1);
            renderTable();
            
        }
    }


    function clearForm (){
        document.getElementById("nama").value = "";
        document.getElementById("harga").value = "";
        document.getElementById("jumlah").value = "";
        document.getElementById("diskon").value = "";
        document.getElementById("diskonType").value = "persen";
        
    }


     const hargaInput = document.getElementById("harga");
     const jumlahInput = document.getElementById("jumlah");
     const diskonInput = document.getElementById("diskon");
     const diskonTypeInput = document.getElementById("diskonType");

     hargaInput.addEventListener("input", preview);
     jumlahInput.addEventListener("input", preview);
     diskonInput.addEventListener("input", preview);
     diskonTypeInput.addEventListener("change", preview);


     const editHargaInput = document.getElementById("editHarga");
     const editJumlahInput = document.getElementById("editJumlah");
     const editDiskonInput = document.getElementById("editDiskon");
     const editTypeInput = document.getElementById("editDiskonType");

     editHargaInput.addEventListener("input", preview);
     editJumlahInput.addEventListener("input", preview);
     editDiskonInput.addEventListener("input", preview);
     editTypeInput.addEventListener("change", preview);
        


     function preview() {

      const harga = parseInt(hargaInput.value) || 0;
      const jumlah = parseInt(jumlahInput.value) || 0;
      const diskon = parseInt(diskonInput.value) || 0;
      const diskonType = diskonTypeInput.value;

      const editHarga = parseInt(editHargaInput.value) || 0;
      const editJumlah = parseInt(editJumlahInput.value) || 0;
      const editDiskon = parseInt(editDiskonInput.value) || 0;
      const editDiskonType = editTypeInput.value;

      const subTotal = harga * jumlah;
      const subTotalEdit = editHarga * editJumlah;

      let nilaiDiskon = 0;
      let nilaiDiskonEdit = 0;

         if (diskonType === "persen") {

             nilaiDiskon = subTotal * diskon / 100;

         } else {

             nilaiDiskon = diskon;

         }

         if (editDiskonType === "persen") {
            nilaiDiskonEdit = subTotalEdit * editDiskon /100;

         } else {

            nilaiDiskonEdit = editDiskon;
         }

      const grandTotal = subTotal - nilaiDiskon;
      const grandTotalEdit = subTotalEdit - nilaiDiskonEdit;

      document.getElementById("subTotal").innerText =`Sub Total : Rp ${subTotal}`;
      document.getElementById("disTotal").innerText = `Diskon : Rp ${nilaiDiskon}`;
      document.getElementById("grandTT").innerText = `Grand Total : Rp ${grandTotal}`;

      document.getElementById("subTotalEdit").innerText =`Sub Total : Rp ${subTotalEdit}`;
      document.getElementById("disTotalEdit").innerText = `Diskon : Rp ${nilaiDiskonEdit}`;
      document.getElementById("grandTotalEdit").innerText = `Grand Total : Rp ${grandTotalEdit}`;
    }
    

    

    const searchInput = document.getElementById("searchInput");

    searchInput.addEventListener("keyup", function() {
        const keyword = searchInput.value.toLowerCase();
        const rows = document.querySelectorAll ("tbody tr");

        rows.forEach(function(row) {
            const text = row.textContent.toLowerCase();

            if (text.includes(keyword)) {
                row.style.display = "";
                
            } else {
                row.style.display = "none";
            }
              
        });
    });

    
   