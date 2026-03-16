const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
]

function fillMonths(id) {

    const select = document.getElementById(id)

    months.forEach((m, i) => {

        const opt = document.createElement("option")
        opt.value = i
        opt.text = m
        select.appendChild(opt)

    })

}

function fillDays(id) {

    const select = document.getElementById(id)

    for (let i = 1; i <= 31; i++) {

        const opt = document.createElement("option")
        opt.value = i
        opt.text = i
        select.appendChild(opt)

    }

}

fillMonths("dobMonth")
fillMonths("targetMonth")

fillDays("dobDay")
fillDays("targetDay")


// calendar buttons

const hiddenDOB = document.getElementById("hiddenDOB")
const hiddenTarget = document.getElementById("hiddenTarget")

document.getElementById("dobCalendar").onclick = () => {

    hiddenDOB.showPicker()

}

document.getElementById("targetCalendar").onclick = () => {

    hiddenTarget.showPicker()

}

hiddenDOB.addEventListener("change", () => {

    const d = new Date(hiddenDOB.value)

    document.getElementById("dobMonth").value = d.getMonth()
    document.getElementById("dobDay").value = d.getDate()
    document.getElementById("dobYear").value = d.getFullYear()

})

hiddenTarget.addEventListener("change", () => {

    const d = new Date(hiddenTarget.value)

    document.getElementById("targetMonth").value = d.getMonth()
    document.getElementById("targetDay").value = d.getDate()
    document.getElementById("targetYear").value = d.getFullYear()

})


// recent date checkbox

document.getElementById("recent").addEventListener("change", function () {

    const today = new Date()

    if (this.checked) {

        document.getElementById("targetMonth").value = today.getMonth()
        document.getElementById("targetDay").value = today.getDate()
        document.getElementById("targetYear").value = today.getFullYear()

        document.getElementById("targetMonth").disabled = true
        document.getElementById("targetDay").disabled = true
        document.getElementById("targetYear").disabled = true

    } else {

        document.getElementById("targetMonth").disabled = false
        document.getElementById("targetDay").disabled = false
        document.getElementById("targetYear").disabled = false

    }

})


// calculate age

document.getElementById("calculateBtn").onclick = () => {

    const by = document.getElementById("dobYear").value
    const bm = document.getElementById("dobMonth").value
    const bd = document.getElementById("dobDay").value

    const ty = document.getElementById("targetYear").value
    const tm = document.getElementById("targetMonth").value
    const td = document.getElementById("targetDay").value

    const birth = new Date(by, bm, bd)
    const end = new Date(ty, tm, td)

    if (end < birth) {
        alert("Invalid! End date must be after birth date.")
        return
    }

    let years = end.getFullYear() - birth.getFullYear()
    let months = end.getMonth() - birth.getMonth()
    let days = end.getDate() - birth.getDate()

    if (days < 0) {

        months--

        const prev = new Date(end.getFullYear(), end.getMonth(), 0).getDate()

        days += prev

    }

    if (months < 0) {

        years--
        months += 12

    }

    const diff = end - birth

    const totalDays = Math.floor(diff / (1000 * 60 * 60 * 24))
    const totalWeeks = Math.floor(totalDays / 7)

    const hours = totalDays * 24
    const minutes = hours * 60
    const seconds = minutes * 60

    const totalMonths = years * 12 + months


    document.getElementById("r1").innerText = `${years} years ${months} months ${days} days`
    document.getElementById("r2").innerText = `or ${totalMonths} months ${days} days`
    document.getElementById("r3").innerText = `or ${totalWeeks} weeks ${days} days`
    document.getElementById("r4").innerText = `or ${totalDays.toLocaleString()} days`
    document.getElementById("r5").innerText = `or ${hours.toLocaleString()} hours`
    document.getElementById("r6").innerText = `or ${minutes.toLocaleString()} minutes`
    document.getElementById("r7").innerText = `or ${seconds.toLocaleString()} seconds`

    document.getElementById("result").style.display = "block"

}