function saveToLocalStorage(){localStorage.setItem("customers",JSON.stringify(customers))
localStorage.setItem( "uid",uid)
}
let storedCustomers =JSON.parse(localStorage.getItem("customers"))
if(storedCustomers){
    customers = storedCustomers
}
let storedUid =localStorage.getItem("uid")
if(storedUid){uid = Number(storedUid)}
customers = [

    {
        customerId: 101,
        fullName: "Rahul Raj",
        emailAddress: "rahul@gmail.com",
        phoneNo: "9876543210",
        altPhoneNo: "9876543211",
        gender: "Male",
        dob: "01-01-2000",
        customerType: "Premium",
        companyName: "NovaCore",
        status: "Active",
        city: "Kochi",
        state: "Kerala",
        country: "India",
        registrationDate: "12-05-2026",
        lastUpdateDate: "15-05-2026",
        check:true,
        image:"luffy.jpg"
    },

    {
        customerId: 102,
        fullName: "Anjali Nair",
        emailAddress: "anjali@gmail.com",
        phoneNo: "9876543222",
        altPhoneNo: "9876543333",
        gender: "Female",
        dob: "10-08-2001",
        customerType: "Regular",
        companyName: "TechNova",
        status: "Inactive",
        city: "Trivandrum",
        state: "Kerala",
        country: "India",
        registrationDate: "10-05-2026",
        lastUpdateDate: "13-05-2026",
        check:true,
        image:"tanjiro.jpg"
    },

    {
        customerId: 103,
        fullName: "Arjun Menon",
        emailAddress: "arjun@gmail.com",
        phoneNo: "9876543444",
        altPhoneNo: "9876543555",
        gender: "Male",
        dob: "15-03-1999",
        customerType: "Enterprise",
        companyName: "SkyTech",
        status: "Active",
        city: "Calicut",
        state: "Kerala",
        country: "India",
        registrationDate: "08-05-2026",
        lastUpdateDate: "11-05-2026",
        check:true,
        image:"luffy.jpg"
    },

    {
        customerId: 104,
        fullName: "Meera Joseph",
        emailAddress: "meera@gmail.com",
        phoneNo: "9876543666",
        altPhoneNo: "9876543777",
        gender: "Female",
        dob: "20-11-2002",
        customerType: "Regular",
        companyName: "Innova Solutions",
        status: "Suspended",
        city: "Kottayam",
        state: "Kerala",
        country: "India",
        registrationDate: "07-05-2026",
        lastUpdateDate: "10-05-2026",
        check:true,
        image:"tanjiro.jpg"
    },

    {
        customerId: 105,
        fullName: "Akash Varma",
        emailAddress: "akash@gmail.com",
        phoneNo: "9876543888",
        altPhoneNo: "9876543999",
        gender: "Male",
        dob: "05-07-1998",
        customerType: "Premium",
        companyName: "CodeSphere",
        status: "Active",
        city: "Ernakulam",
        state: "Kerala",
        country: "India",
        registrationDate: "06-05-2026",
        lastUpdateDate: "09-05-2026",
        check:true,
        image:"luffy.jpg"
    },

    {
        customerId: 106,
        fullName: "Riya Thomas",
        emailAddress: "riya@gmail.com",
        phoneNo: "9876544000",
        altPhoneNo: "9876544111",
        gender: "Female",
        dob: "12-09-2001",
        customerType: "Enterprise",
        companyName: "FutureEdge",
        status: "Inactive",
        city: "Thrissur",
        state: "Kerala",
        country: "India",
        registrationDate: "05-05-2026",
        lastUpdateDate: "08-05-2026",
        check:true,
        image:"tanjiro.jpg"
    },

    {
        customerId: 107,
        fullName: "Vishnu Prasad",
        emailAddress: "vishnu@gmail.com",
        phoneNo: "9876544222",
        altPhoneNo: "9876544333",
        gender: "Male",
        dob: "25-12-1997",
        customerType: "Regular",
        companyName: "HexaCorp",
        status: "Active",
        city: "Kannur",
        state: "Kerala",
        country: "India",
        registrationDate: "04-05-2026",
        lastUpdateDate: "07-05-2026",
        check:true,
        image:"luffy.jpg"
    },

    {
        customerId: 108,
        fullName: "Sneha Pillai",
        emailAddress: "sneha@gmail.com",
        phoneNo: "9876544444",
        altPhoneNo: "9876544555",
        gender: "Female",
        dob: "30-04-2000",
        customerType: "Premium",
        companyName: "AlphaWave",
        status: "Suspended",
        city: "Alappuzha",
        state: "Kerala",
        country: "India",
        registrationDate: "03-05-2026",
        lastUpdateDate: "06-05-2026",
        check:true,
        image:"tanjiro.jpg"
    },

    {
        customerId: 109,
        fullName: "Nikhil Das",
        emailAddress: "nikhil@gmail.com",
        phoneNo: "9876544666",
        altPhoneNo: "9876544777",
        gender: "Male",
        dob: "18-06-1996",
        customerType: "Enterprise",
        companyName: "VisionTech",
        status: "Active",
        city: "Palakkad",
        state: "Kerala",
        country: "India",
        registrationDate: "02-05-2026",
        lastUpdateDate: "05-05-2026",
        check:true,
        image:"luffy.jpg"
    },

    {
        customerId: 110,
        fullName: "Aparna Krishnan",
        emailAddress: "aparna@gmail.com",
        phoneNo: "9876544888",
        altPhoneNo: "9876544999",
        gender: "Female",
        dob: "08-02-2003",
        customerType: "Regular",
        companyName: "BluePeak",
        status: "Inactive",
        city: "Malappuram",
        state: "Kerala",
        country: "India",
        registrationDate: "01-05-2026",
        lastUpdateDate: "04-05-2026",
        check:true,
        image:"tanjiro.jpg"
    },
    {
        customerId: 111,
        fullName: "Aditya Kumar",
        emailAddress: "aditya@gmail.com",
        phoneNo: "9876545001",
        altPhoneNo: "9876545002",
        gender: "Male",
        dob: "14-03-1999",
        customerType: "Premium",
        companyName: "NextWave",
        status: "Active",
        city: "Mumbai",
        state: "Maharashtra",
        country: "India",
        registrationDate: "11-05-2026",
        lastUpdateDate: "15-05-2026",
        check:true,
        image:"luffy.jpg"
    },
    
    {
        customerId: 112,
        fullName: "Priya Sharma",
        emailAddress: "priya@gmail.com",
        phoneNo: "9876545003",
        altPhoneNo: "9876545004",
        gender: "Female",
        dob: "08-07-2001",
        customerType: "Regular",
        companyName: "CloudNet",
        status: "Inactive",
        city: "Delhi",
        state: "Delhi",
        country: "India",
        registrationDate: "10-05-2026",
        lastUpdateDate: "14-05-2026",
        check:true,
        image:"tanjiro.jpg"
    },
    
    {
        customerId: 113,
        fullName: "Karan Mehta",
        emailAddress: "karan@gmail.com",
        phoneNo: "9876545005",
        altPhoneNo: "9876545006",
        gender: "Male",
        dob: "22-10-1998",
        customerType: "Enterprise",
        companyName: "InfoGrid",
        status: "Suspended",
        city: "Bangalore",
        state: "Karnataka",
        country: "India",
        registrationDate: "09-05-2026",
        lastUpdateDate: "13-05-2026",
        check:true,
        image:"luffy.jpg"
    },
    
    {
        customerId: 114,
        fullName: "Neha Reddy",
        emailAddress: "neha@gmail.com",
        phoneNo: "9876545007",
        altPhoneNo: "9876545008",
        gender: "Female",
        dob: "17-12-2000",
        customerType: "Premium",
        companyName: "SkyLabs",
        status: "Active",
        city: "Hyderabad",
        state: "Telangana",
        country: "India",
        registrationDate: "08-05-2026",
        lastUpdateDate: "12-05-2026",
        check:true,
        image:"tanjiro.jpg"
    },
    
    {
        customerId: 115,
        fullName: "Rohit Singh",
        emailAddress: "rohit@gmail.com",
        phoneNo: "9876545009",
        altPhoneNo: "9876545010",
        gender: "Male",
        dob: "02-04-1997",
        customerType: "Regular",
        companyName: "DataBridge",
        status: "Inactive",
        city: "Pune",
        state: "Maharashtra",
        country: "India",
        registrationDate: "07-05-2026",
        lastUpdateDate: "11-05-2026",
        check:true,
        image:"luffy.jpg"
    },
    
    {
        customerId: 116,
        fullName: "Aisha Khan",
        emailAddress: "aisha@gmail.com",
        phoneNo: "9876545011",
        altPhoneNo: "9876545012",
        gender: "Female",
        dob: "11-09-2002",
        customerType: "Enterprise",
        companyName: "VisionCore",
        status: "Active",
        city: "Chennai",
        state: "Tamil Nadu",
        country: "India",
        registrationDate: "06-05-2026",
        lastUpdateDate: "10-05-2026",
        check:true,
        image:"tanjiro.jpg"
    },
    
    {
        customerId: 117,
        fullName: "Manoj Pillai",
        emailAddress: "manoj@gmail.com",
        phoneNo: "9876545013",
        altPhoneNo: "9876545014",
        gender: "Male",
        dob: "19-06-1996",
        customerType: "Premium",
        companyName: "AlphaTech",
        status: "Suspended",
        city: "Kochi",
        state: "Kerala",
        country: "India",
        registrationDate: "05-05-2026",
        lastUpdateDate: "09-05-2026",
        check:true,
        image:"luffy.jpg"
    },
    
    {
        customerId: 118,
        fullName: "Divya Nair",
        emailAddress: "divya@gmail.com",
        phoneNo: "9876545015",
        altPhoneNo: "9876545016",
        gender: "Female",
        dob: "25-08-2001",
        customerType: "Regular",
        companyName: "NetFusion",
        status: "Active",
        city: "Trivandrum",
        state: "Kerala",
        country: "India",
        registrationDate: "04-05-2026",
        lastUpdateDate: "08-05-2026",
        check:true,
        image:"tanjiro.jpg"
    },
    
    {
        customerId: 119,
        fullName: "Sanjay Verma",
        emailAddress: "sanjay@gmail.com",
        phoneNo: "9876545017",
        altPhoneNo: "9876545018",
        gender: "Male",
        dob: "30-01-1995",
        customerType: "Enterprise",
        companyName: "MegaSoft",
        status: "Inactive",
        city: "Jaipur",
        state: "Rajasthan",
        country: "India",
        registrationDate: "03-05-2026",
        lastUpdateDate: "07-05-2026",
        check:true,
        image:"luffy.jpg"
    },
    
    {
        customerId: 120,
        fullName: "Pooja Menon",
        emailAddress: "pooja@gmail.com",
        phoneNo: "9876545019",
        altPhoneNo: "9876545020",
        gender: "Female",
        dob: "15-05-2000",
        customerType: "Premium",
        companyName: "BrightPath",
        status: "Active",
        city: "Coimbatore",
        state: "Tamil Nadu",
        country: "India",
        registrationDate: "02-05-2026",
        lastUpdateDate: "06-05-2026",
        check:true,
        image:"tanjiro.jpg"
    },{
        customerId: 121,
        fullName: "Rahul Raj",
        emailAddress: "rahul@gmail.com",
        phoneNo: "9876543210",
        altPhoneNo: "9876543211",
        gender: "Male",
        dob: "01-01-2000",
        customerType: "Premium",
        companyName: "NovaCore",
        status: "Active",
        city: "Kochi",
        state: "Kerala",
        country: "India",
        registrationDate: "12-05-2026",
        lastUpdateDate: "15-05-2026",
        check:true,
        image:"luffy.jpg",
        
    },

];
let deleteCustomerId=null
let total=0,active=0,inactive=0,premium=0,uid=121;
let searchInput=document.getElementById("searchInput")
let table=document.getElementById("tablebody")
// filter
let statusFilter=document.getElementById("statusFilter")
statusFilter.onchange=function(){
    selectedStatus=this.value
    currentpage=1
    displayTable()
    createPagination()
}
let typeFilter=document.getElementById("typeFilter")
typeFilter.onchange=function(){
    selectedType=this.value
    currentpage=1
    displayTable()
    createPagination()
}
function openDeleteModal(id){
    deleteCustomerId=id
    let modal=new bootstrap.Modal(document.getElementById("deleteModal"))
    modal.show()
}
document.getElementById("confirmDeleteBtn").onclick=function(){
    let customer=customers.find(function(cust){
        return cust.customerId===deleteCustomerId
    })
    customer.check=false
    saveToLocalStorage()
    displayTable()
    createPagination()
    bootstrap.Modal.getInstance(document.getElementById("deleteModal")).hide()
    showToast()
}
// TABLE
function dotcreation(id,row)
{
    let moretd=document.createElement("td")
    moretd.id=id
    moretd.innerHTML = `
<div class="dropdown">
    <button class="btn btn-sm btn-light border-0" data-bs-toggle="dropdown">
        <i class="fa-solid fa-ellipsis-vertical"></i>
    </button>

    <ul class="dropdown-menu">
        <li><a class="dropdown-item"   onclick="viewCustomer(${id})">
        <i class="fa-solid fa-eye me-2"></i>View</a></li>
        <li><a class="dropdown-item" onclick="editor(${id})">
        <i class="fa-solid fa-pencil me-2"></i>Edit</a></li>
        <li><hr class=dropdown-divider"></li>
        <li><a class="dropdown-item text-danger" onclick="openDeleteModal(${id})">
        <i class="fa-solid fa-trash me-2"></i>Delete</a></li>
    </ul>
</div>
`
    row.appendChild(moretd)
}

function cellcreation(value,row)
{
    let data=document.createElement("td")
    data.textContent=value
    row.appendChild(data)
}
function creationtable(cust)
{
    let row=document.createElement("tr")
    row.id="row"+cust.customerId
    table.appendChild(row)
    cellcreation(cust.customerId,row)
    cellcreation(cust.fullName,row)
    cellcreation(cust.emailAddress,row)
    cellcreation(cust.phoneNo,row)
    let test=cust.customerType
    let data=document.createElement("td")
    data.textContent=test
    data.style.fontWeight = "bold";
    if(test==="Premium")
        data.classList.add("premium")
    else if(test==="Enterprise")
        data.classList.add("enterprise")
    else
        data.classList.add("regular")
    row.appendChild(data)
    test=cust.status
    data=document.createElement("td")
    data.textContent=test
    data.style.fontWeight = "bold";
    if(test==="Active")
        data.style.setProperty("color","#22c55e","important");
    else if(test==="Inactive")
        data.style.setProperty("color","#9ca3af","important");
    else
        data.style.setProperty("color","#ef4444","important");
    row.appendChild(data)
    dotcreation(cust.customerId,row)
}
function card(){
    total=0
    active=0
    inactive=0
    premium=0
for(let cust of customers)
{ 
    
    if(cust.check)
    {
        total++
        if(cust.status==="Active")
            active++
        else if(cust.status==="Inactive")
            inactive++
        if(cust.customerType==="Premium")
            premium++
    }
}
document.getElementById("totalcust").innerHTML=total
document.getElementById("premiumcust").innerHTML=premium
document.getElementById("activecust").innerHTML=active
document.getElementById("inactivecust").innerHTML=inactive
}
let currentpage=1
let selectedStatus="All"
let selectedType="All"
let rowsperpage=5
function displayTable()
{
 table.innerHTML=""
 let start=(currentpage-1)*rowsperpage
 let end=start+rowsperpage
 let searchValue=searchInput.value.toLowerCase()
 let visibleCustomer=customers.filter(function(cust){
    let statusMatch=selectedStatus==="All" || cust.status===selectedStatus
    let typeMatch=selectedType==="All" || cust.customerType===selectedType
    let searchMatch=cust.fullName.toLowerCase().includes(searchValue) || cust.emailAddress.toLowerCase().includes(searchValue) || cust.companyName.toLowerCase().includes(searchValue)
    return(cust.check && statusMatch && typeMatch && searchMatch)
 })
 let paginatedCustomers=visibleCustomer.slice(start,end);
 if(paginatedCustomers.length===0)
 {
    table.innerHTML=   `<tr>
        <td colspan="7" class="text-center text-muted py-4">
        <i class="fa-solid fa-circle-exclamation me-2"></i>
        No Customers Found
        </td></tr>`
        return
 }
 for(let cust of paginatedCustomers)
 {
    if(cust.check)
    {
        creationtable(cust)
    }
 }
}
function createPagination() {
    let pagination = document.getElementById("pagination")
    pagination.innerHTML = ""

    let visibleCustomer = customers.filter(function(cust) {
        let statusMatch = selectedStatus === "All" || cust.status === selectedStatus
        let typeMatch = selectedType === "All" || cust.customerType === selectedType
        return (cust.check && statusMatch && typeMatch)
    })

    let totalPages = Math.ceil(visibleCustomer.length / rowsperpage)
    if (totalPages <= 1) return

    let wrapper = document.createElement("div")
    wrapper.classList.add("pagination-wrapper")

    let info = document.createElement("span")
    info.classList.add("page-info")
    let start = (currentpage - 1) * rowsperpage + 1
    let end = Math.min(currentpage * rowsperpage, visibleCustomer.length)
   


    let btnGroup = document.createElement("div")
    btnGroup.classList.add("pagination-btns")

    // Prev
    let prevBtn = document.createElement("button")
    prevBtn.innerHTML = `<i class="fa-solid fa-chevron-left"></i>`
    prevBtn.classList.add("page-btn", "page-nav")
    prevBtn.disabled = currentpage === 1
    prevBtn.onclick = function () { currentpage--; displayTable(); createPagination() }
    btnGroup.appendChild(prevBtn)

    // Build page list: 1 ... 4 5 6 ... 11
    let pages = []
    pages.push(1)
    if (currentpage > 3) pages.push("...")
    for (let i = Math.max(2, currentpage - 1); i <= Math.min(totalPages - 1, currentpage + 1); i++) {
        pages.push(i)
    }
    if (currentpage < totalPages - 2) pages.push("...")
    pages.push(totalPages)

    pages.forEach(function (p) {
        if (p === "...") {
            let dots = document.createElement("span")
            dots.textContent = "..."
            dots.classList.add("page-dots")
            btnGroup.appendChild(dots)
        } else {
            let btn = document.createElement("button")
            btn.textContent = p
            btn.classList.add("page-btn")
            if (p === currentpage) btn.classList.add("page-active")
            btn.onclick = function () { currentpage = p; displayTable(); createPagination() }
            btnGroup.appendChild(btn)
        }
    })

    // Next
    let nextBtn = document.createElement("button")
    nextBtn.innerHTML = `<i class="fa-solid fa-chevron-right"></i>`
    nextBtn.classList.add("page-btn", "page-nav")
    nextBtn.disabled = currentpage === totalPages
    nextBtn.onclick = function () { currentpage++; displayTable(); createPagination() }
    btnGroup.appendChild(nextBtn)

    wrapper.appendChild(btnGroup)
    pagination.appendChild(wrapper)
}


// sort
let icon_name=document.createElement("i")
let icon_status=document.createElement("i")
let icon_regdate=document.createElement("i")
let name_ascending=true
let status_ascending=true
let regdate_ascending=true
let sortname=document.getElementById("sortname")
let sortstatus=document.getElementById("sortstatus")
sortregdate=document.getElementById("sortregdate")
sortname.onclick=function(){
    if(name_ascending)
    {
        customers.sort(function(a,b){
            return a.fullName.localeCompare(b.fullName)
        })
        table.innerHTML=""
        displayTable()
        createPagination()
        name_ascending=false
        icon_name.style.color="white"
        icon_name.classList.remove("fa-chevron-down")
        icon_name.classList.add("fa-solid","fa-chevron-up")
        sortname.appendChild(icon_name)
    }
    else{
        customers.sort(function(a,b){
            return b.fullName.localeCompare(a.fullName)
        })
        table.innerHTML=""
        displayTable()
        createPagination()
        
        name_ascending=true
        icon_name.classList.remove("fa-chevron-up")
        icon_name.style.color="white"
        icon_name.classList.add("fa-solid","fa-chevron-down")
        sortname.appendChild(icon_name)
    }

}
sortstatus.onclick=function(){  
    if(status_ascending)
    {
        customers.sort(function(a,b){
            return a.status.localeCompare(b.status)
        })
        displayTable()
        createPagination()
        status_ascending=false
        icon_status.classList.remove("fa-chevron-down")
        icon_status.style.color="white"
        icon_status.classList.add("fa-solid","fa-chevron-up")
        sortstatus.appendChild(icon_status)
    }
    else
    {
        customers.sort(function(a,b){
            return b.status.localeCompare(a.status)
        })
        displayTable()
        createPagination()
        status_ascending=true
        icon_status.classList.remove("fa-chevron-up")
        icon_status.style.color="white"
        icon_status.classList.add("fa-solid","fa-chevron-down")
        sortstatus.appendChild(icon_status)
    }
}
// sortregdate.onclick=function(){
//     if(regdate_ascending)
//     {
//         customers.sort(function(a,b){
//             return a.registrationDate.localeCompare(b.registrationDate)
//         })
//         displayTable()
//         createPagination()
//         regdate_ascending=false
//         icon_regdate.classList.remove("fa-chevron-down")
//         icon_regdate.style.color="white"
//         icon_regdate.classList.add("fa-solid","fa-chevron-up")
//         sortregdate.appendChild(icon_regdate)
//     }
//     else
//     {
//         customers.sort(function(a,b){
//             return b.registrationDate.localeCompare(a.registrationDate)
//         })
//         displayTable()
//         createPagination()
//         regdate_ascending=true
//         icon_regdate.classList.remove("fa-chevron-up")
//         icon_regdate.style.color="white"
//         icon_regdate.classList.add("fa-solid","fa-chevron-down")
//         sortregdate.appendChild(icon_regdate)
//     }
// }
// pagination
card()
displayTable()
createPagination()

//more options

function viewCustomer(id) {
    let customer=customers.find(function(cust){
        return cust.customerId===id
    })
    let modalBody = document.getElementById("modalBody");
    let statusClass = customer.status === "Active" ? "bg-success" : 
                     (customer.status === "Inactive" ? "bg-secondary" : "bg-danger");
    modalBody.innerHTML = `
        <div class="container-fluid p-0">
            <!-- Header Section -->
            <div class="text-center mb-4">
                <div class="profile-icon-wrapper shadow-sm">
                <img src="${customer.image}" class="profile-img">
                </div>
                <h3 class="fw-bold mb-1">${customer.fullName}</h3>
                <span class="status-badge text-white ${statusClass}">${customer.status}</span>
            </div>
            <div class="row g-4 mb-4">
                <div class="col-6">
                    <label class="form-label-custom">Customer ID</label>
                    <p><i class="fa-solid fa-id-badge me-2 text-primary"></i>#${customer.customerId}</p>
                </div>
                <div class="col-6">
                    <label class="form-label-custom">Membership</label>
                    <p><i class="fa-solid fa-crown me-2 text-warning"></i>${customer.customerType}</p>
                </div>
                <div class="col-6">
                    <label class="form-label-custom">Email Address</label>
                    <p><i class="fa-solid fa-envelope me-2 text-info"></i>${customer.emailAddress}</p>
                </div>
                <div class="col-6">
                    <label class="form-label-custom">Phone Number</label>
                    <p><i class="fa-solid fa-phone me-2 text-success"></i>${customer.phoneNo}, ${customer.altPhoneNo}</p>
                </div>
                <div class="col-6">
                    <label class="form-label-custom">Company</label>
                    <p><i class="fa-solid fa-building me-2 text-secondary"></i>${customer.companyName}</p>
                </div>
                <div class="col-6">
                    <label class="form-label-custom">Location</label>
                    <p><i class="fa-solid fa-location-dot me-2 text-danger"></i>${customer.city}, ${customer.state}, ${customer.country}</p>
                </div>
            </div>
            <div class="bg-light p-3 rounded-4 mt-4">
                <div class="row text-center">
                    <div class="col-4 border-end">
                        <small class="text-muted d-block text-uppercase fw-bold" style="font-size: 0.65rem;">Joined</small>
                        <span class="fw-bold">${customer.registrationDate}</span>
                    </div>
                    <div class="col-4 border-end">
                        <small class="text-muted d-block text-uppercase fw-bold" style="font-size: 0.65rem;">Last Updated</small>
                        <span class="fw-bold">${customer.lastUpdateDate}</span>
                    </div>
                    <div class="col-4">
                        <small class="text-muted d-block text-uppercase fw-bold" style="font-size: 0.65rem;">Gender</small>
                        <span class="fw-bold">${customer.gender}</span>
                    </div>
                </div>
            </div>
        </div>
    `;
    let modal = new bootstrap.Modal(document.getElementById("viewModal"));
    modal.show();
}



//Adding
function showAddCustomer()
{
    let formsection=document.getElementById("addcustomer-section")
    let dashboard=document.getElementById("dashboard-section")
    dashboard.classList.add("d-none")
    formsection.classList.remove("d-none");
    formsection.classList.add("d-block")
    let customerId=document.getElementById("inputCustomerId")
    customerId.value=uid+1
    window.scrollTo({
        top:0,
        behavior:"smooth"
    })
}
function hideadd()
{
    let formsection=document.getElementById("addcustomer-section")
    let dashboard=document.getElementById("dashboard-section")
    formsection.classList.add("d-none");
    formsection.classList.remove("d-block")
    dashboard.classList.remove("d-none")
    resetForm()
}



let imageInput=document.getElementById("inputImg")
imageInput.onchange=function(event){
    let image=document.getElementById("previewImg")
    let file=event.target.files[0]
    if(file){
        image.src=URL.createObjectURL(file)
    }
}

// Validation
function validateName(){
    let nameInput=document.getElementById("inputFullName")
    let error=document.getElementById("nameError")
    let value=nameInput.value.trim()
    let regex=/^[A-Za-z ]+$/
    if(value===""){
        error.textContent="Full name is required"
        error.classList.remove("d-none")
        nameInput.classList.remove("input-success")
        nameInput.classList.add("input-error")
        return false
    }
    if(value.length<3){
        error.textContent="Minimum  3 characters required"
        error.classList.remove("d-none")
        nameInput.classList.add("input-error")
        nameInput.classList.remove("input-success")
        return false
    }
    if(value.length>50){
        error.textContent="Maximum 50 characters allowed"
        error.classList.remove("d-none")
        nameInput.classList.add("input-error")
        nameInput.classList.remove("input-success")
        return false
    }
    if(!regex.test(value)){
        error.textContent="Only alphabets and spaces allowed"
        error.classList.remove("d-none")
        nameInput.classList.add("input-error")
        nameInput.classList.remove("input-success")
        return false
    }
    error.classList.add("d-none")
        nameInput.classList.remove("input-error")
        nameInput.classList.add("input-success")
        return true
}
document.getElementById("inputFullName").oninput=validateName

function validateEmail()
{
    let emailInput=document.getElementById("inputEmailId")
    let error=document.getElementById("emailError")
    let value=emailInput.value.trim()
    let regex=/^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if(value==="")
    {
        error.textContent="Email is required!!"
        error.classList.remove("d-none")
        emailInput.classList.add("input-error")
        emailInput.classList.remove("input-success")
        return false
    }
    if(!regex.test(value))
    {
        error.textContent="Invalid email format"
        error.classList.remove("d-none")
        emailInput.classList.add("input-error")
        emailInput.classList.remove("input-success")
        return false
    }
    let duplicate=customers.find(function(cust){
        return cust.emailAddress.toLowerCase()===value.toLowerCase()
    })
    if(duplicate)
    {
        error.textContent="Email already exists"
        error.classList.remove("d-none")
        emailInput.classList.add("input-error")
        emailInput.classList.remove("input-success")
        return false
    }
    error.classList.add("d-none")
        emailInput.classList.remove("input-error")
        emailInput.classList.add("input-success")
        return true
    
}
document.getElementById("inputEmailId").oninput=validateEmail

function validatePhone(){
    let phoneInput=document.getElementById("inputPhnno")
    let error=document.getElementById("phoneError")
    let value=phoneInput.value.trim()
    let regex=/^[0-9]+$/
    if(value===""){
        error.textContent="Phone number is required"
        error.classList.remove("d-none")
        phoneInput.classList.add("input-error")
        phoneInput.classList.remove("input-success")
        return false
    }
    if(!regex.test(value)){
        error.textContent="only digits allowed"
        error.classList.remove("d-none")
        phoneInput.classList.add("input-error")
        phoneInput.classList.remove("input-success")
        return false
    }
    if(value.length<10){
        error.textContent="Min 10 digits required"
        error.classList.remove("d-none")
        phoneInput.classList.add("input-error")
        phoneInput.classList.remove("input-success")
        return false
    }
    if(value.length>15){
        error.textContent="Max 15 digits allowed"
        error.classList.remove("d-none")
        phoneInput.classList.add("input-error")
        phoneInput.classList.remove("input-success")
        return false
    }
        error.classList.add("d-none")
        phoneInput.classList.remove("input-error")
        phoneInput.classList.add("input-success")
        return true
}
document.getElementById("inputPhnno").oninput=validatePhone

function validateAltPhone(){
    let altInput=document.getElementById("inputAltPhnno")
    let phoneInput=document.getElementById("inputPhnno")
    let error=document.getElementById("altPhoneError")
    let value=altInput.value.trim()
    let primary=phoneInput.value.trim()
    let regex=/^[0-9]+$/

    if(value===""){
        error.classList.add("d-none")
        altInput.classList.remove("input-error")
        altInput.classList.remove("input-success")
        return true
    }
    if(!regex.test(value)){
        error.textContent="only digits allowed"
        error.classList.remove("d-none")
        altInput.classList.add("input-error")
        altInput.classList.remove("input-success")
        return false
    }
    if(value.length<10){
        error.textContent="Min 10 digits required"
        error.classList.remove("d-none")
        altInput.classList.add("input-error")
        altInput.classList.remove("input-success")
        return false
    }
    if(value.length>15){
        error.textContent="Max 15 digits allowed"
        error.classList.remove("d-none")
        altInput.classList.add("input-error")
        altInput.classList.remove("input-success")
        return false
    }
    if(value===primary)
    {
        error.textContent="Alternate number cannot match Primary Number"
        error.classList.remove("d-none")
        altInput.classList.add("input-error")
        altInput.classList.remove("input-success")
        return false
    }
    error.classList.add("d-none")
        altInput.classList.remove("input-error")
        altInput.classList.add("input-success")
        return true
}
document.getElementById("inputAltPhnno").oninput=validateAltPhone

function validateDob(){
    let dobInput=document.getElementById("inputDob")
    let error=document.getElementById("dobError")
    let value=dobInput.value
    if(value===""){
        error.textContent="Date of birth is required"
        error.classList.remove("d-none")
        dobInput.classList.add("input-error")
        dobInput.classList.remove("input-success")
        return false
    }
    
    let dob=new Date(value)
    let today=new Date()
    let age=today.getFullYear()-dob.getFullYear()
    let monthDiffrence=today.getMonth()-dob.getMonth()
    if(monthDiffrence<0 || (monthDiffrence===0 && today.getDate()<dob.getDate()))
    {
        age--
    }
    if(age<18)
    {
        error.textContent="Customer must be at least 18 years old"
        error.classList.remove("d-none")
        dobInput.classList.add("input-error")
        dobInput.classList.remove("input-success")
        return false
    }
        error.classList.add("d-none")
        dobInput.classList.remove("input-error")
        dobInput.classList.add("input-success")
        return true
}
document.getElementById("inputDob").onchange=validateDob

function validateCompany(){
    let companyInput=document.getElementById("inputCompany")
    let customerType=document.getElementById("inputCustomerType").value
    let error=document.getElementById("companyError")
    let value=companyInput.value.trim()
    if(customerType==="Enterprise" && value==="")
    {
        error.textContent="Company name is required for Enterprise Customers"
        error.classList.remove("d-none")
        companyInput.classList.add("input-error")
        companyInput.classList.remove("input-success")
        return false
    }
        error.classList.add("d-none")
        companyInput.classList.remove("input-error")
        if(value !=="")
        {
            companyInput.classList.add("input-success")
        }
        return true
}
document.getElementById("inputCompany").oninput=validateCompany
document.getElementById("inputCustomerType").onchange=validateCompany

function validateImage(){
    let imageInput=document.getElementById("inputImg")
    let preview=document.getElementById("previewImg")
    let error= document.getElementById("imgError")
    let file=imageInput.files[0]
    if(!file)
    {
        error.textContent="profile image is required"
        error.classList.remove("d-none")
        imageInput.classList.add("input-error")
        imageInput.classList.remove("input-success")
        return false
    }
    if(!file.type.startsWith("image/")){
        error.textContent="Only image files allowed"
        error.classList.remove("d-none")
        imageInput.classList.add("input-error")
        imageInput.classList.remove("input-success")
        preview.src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
        return false
    }
preview.src=URL.createObjectURL(file)
        error.classList.add("d-none")
        imageInput.classList.remove("input-error")
        imageInput.classList.add("input-success")
        return true
}
document.getElementById("inputImg").onchange=validateImage

function saveCustomer(){
    let isValid=validateName() && validateEmail() && validatePhone() && validateAltPhone() && validateDob() && validateCompany() && validateImage()
    if(!isValid)
    {
        alert("Please fix Erorrs!!")
        return
    }
    uid++
    saveToLocalStorage()
    let imageFile=document.getElementById("inputImg").files[0]
    let today=new Date().toLocaleDateString("en-GB")
    let status=document.querySelector('input[name="customerStatus"]:checked')?.value || "Active"
    let newCustomer={
        customerId:uid,
        fullName:document.getElementById("inputFullName").value,
        emailAddress:document.getElementById("inputEmailId").value,
        phoneNo:document.getElementById("inputPhnno").value,
        altPhoneNo:document.getElementById("inputAltPhnno").value,
        dob:document.getElementById("inputDob").value,
        customerType:document.getElementById("inputCustomerType").value,
        companyName:document.getElementById("inputCompany").value,
        status: status,
        city:document.getElementById("inputCity").value,
        state:document.getElementById("inputState").value,
        country:document.getElementById("inputCountry").value,
        registrationDate: today,
        lastUpdateDate: today,
        gender: "Male",
        check: true,
        image:URL.createObjectURL(imageFile)
    }
    customers.push(newCustomer)
    card()
    displayTable()
    createPagination()
    hideadd()
    resetForm()
    alert("Customer Added Successfully!!!")
    }
    function resetForm(){
        document.getElementById("inputEmailId").value = ""
        document.getElementById("inputFullName").value = ""
        document.getElementById("inputPhnno").value = ""
        document.getElementById("inputAltPhnno").value = ""
        document.getElementById("inputDob").value = ""
        document.getElementById("inputCompany").value = ""
        document.getElementById("inputCity").value = ""
        document.getElementById("inputState").value = ""
        document.getElementById("inputCountry").selectedIndex = 0
        document.getElementById("inputCustomerType").selectedIndex = 0
        document.getElementById("inputImg").value = ""
        document.getElementById("previewImg").src =
        "https://cdn-icons-png.flaticon.com/512/149/149071.png"
        let allInputs =document.querySelectorAll(".modern-input")  
        allInputs.forEach(function(input){
        input.classList.remove("input-success")
        input.classList.remove("input-error")
        })
        let allErrors=document.querySelectorAll("small")
        allErrors.forEach(function(error)
        {
            error.classList.add("d-none")
        }) 
    }
    document.getElementById("saveCustomerBtn").onclick=saveCustomer

searchInput.oninput=function()
{
    currentpage=1
    displayTable()
    createPagination()
}

function showToast(){
    let toast=new bootstrap.Toast(document.getElementById("deleteToast"),
    {
        delay:2000
    })
    toast.show()
}

function editor(id){
            
}