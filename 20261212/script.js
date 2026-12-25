document.addEventListener("DOMContentLoaded", function () {
    const contactForm = document.getElementById("contactForm");

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault(); // ป้องกันหน้าเว็บรีเฟรชก่อนตรวจสอบ

        // ดึงค่าจากช่องกรอกข้อมูล
        const fullName = document.getElementById("fullName").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        // ดึง element สำหรับแสดงข้อความแจ้งเตือน
        const nameError = document.getElementById("nameError");
        const emailError = document.getElementById("emailError");
        const subjectError = document.getElementById("subjectError");
        const messageError = document.getElementById("messageError");

        // ล้างข้อความแจ้งเตือนเก่า
        nameError.textContent = "";
        emailError.textContent = "";
        subjectError.textContent = "";
        messageError.textContent = "";

        let isValid = true;

        if (fullName === "") {
            nameError.textContent = "กรุณากรอกชื่อ-นามสกุล";
            isValid = false;
        }

        if (email === "") {
            emailError.textContent = "กรุณากรอกอีเมล";
            isValid = false;
        } else if (!email.includes("@") || !email.includes(".")) {
            emailError.textContent = "รูปแบบอีเมลไม่ถูกต้อง";
            isValid = false;
        }

        if (subject === "") {
            subjectError.textContent = "กรุณากรอกหัวข้อติดต่อ";
            isValid = false;
        }

        if (message === "") {
            messageError.textContent = "กรุณากรอกข้อความ";
            isValid = false;
        }

        // หากกรอกครบถ้วนและถูกต้อง ให้แสดง Alert
        if (isValid) {
            alert("ส่งข้อความเสร็จสิ้น");
            contactForm.reset(); // ล้างค่าในฟอร์มหลังส่งสำเร็จ
        }
    });
});