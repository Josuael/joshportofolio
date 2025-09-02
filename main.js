let toggleDetail = function(e) {
    const target = $(e.target)


    if($(target).hasClass("active")){
        $(target).html("More info").removeClass("active")
    } else {
        $(target).html("Less info").addClass("active")
    }

    

    const item = $(target).parents(".about-exp-item")
    const detail = $(item).children(".about-exp-item-detail")

    $(detail).slideToggle()
}

let onFormsubmit = function(e) {
    e.preventDefault()
    const email = $("inp_email")
    const subject = $("inp_subject")
    const msg = $("inp_message")

    if(!$(email).val()){
        alert("Email is required!")
    } else if (!$(subject).val()){
        alert("Subject is required!")
    }
    else if (!$(msg).val()){
        alert("Message is required!")
    } else {
        alert("Form Submitted!")
        $(email).val("")
        $(subject).val("")
        $(msg).val("")
    }
}
