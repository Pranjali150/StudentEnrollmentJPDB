var connToken = "90934839|-31949264906018556|90957867";
var dbName = "SCHOOL-DB";
var relName = "STUDENT-TABLE";

function resetForm() {
    $("#studentForm")[0].reset();
    $("#rollNo").prop("disabled", false);
    disableAll();
    $("#rollNo").focus();
}

function disableAll() {
    $("#fullName, #class, #birthDate, #address, #enrollDate").prop("disabled", true);
    $("#saveBtn, #updateBtn").prop("disabled", true);
}

function enableAll() {
    $("#fullName, #class, #birthDate, #address, #enrollDate").prop("disabled", false);
}

function validateData() {
    if ($("#rollNo").val() === "" ||
        $("#fullName").val() === "" ||
        $("#class").val() === "" ||
        $("#birthDate").val() === "" ||
        $("#address").val() === "" ||
        $("#enrollDate").val() === "") {
        alert("All fields are mandatory");
        return false;
    }
    return true;
}

function getStudent() {
    var roll = $("#roll").val();
    if (roll === "") return;

    var getReq = createGET_BY_KEYRequest(
        connToken, dbName, relName,
        JSON.stringify({ Roll_No: roll })
    );

    jQuery.ajaxSetup({ async: false });
    var res = executeCommandAtGivenBaseUrl(
        getReq,
        "http://api.login2explore.com:5577",
        "/api/irl"
    );
    jQuery.ajaxSetup({ async: true });

    if (res.status === 400) {
        enableAll();
        $("#saveBtn").prop("disabled", false);
    } else {
        var data = JSON.parse(res.data).record;
        $("#fullName").val(data.Full_Name);
        $("#class").val(data.Class);
        $("#birthDate").val(data.Birth_Date);
        $("#address").val(data.Address);
        $("#enrollDate").val(data.Enrollment_Date);

        $("#rollNo").prop("disabled", true);
        enableAll();
        $("#updateBtn").prop("disabled", false);
    }
}

function saveStudent() {
    if (!validateData()) return;

    var jsonStr = {
        Roll_No: $("#rollNo").val(),
        Full_Name: $("#fullName").val(),
        Class: $("#class").val(),
        Birth_Date: $("#birthDate").val(),
        Address: $("#address").val(),
        Enrollment_Date: $("#enrollDate").val()
    };

    var putReq = createPUTRequest(
        connToken,
        JSON.stringify(jsonStr),
        dbName,
        relName
    );

    executeCommandAtGivenBaseUrl(
        putReq,
        "http://api.login2explore.com:5577",
        "/api/iml"
    );

    alert("Student Saved Successfully");
    resetForm();
}

function updateStudent() {
    if (!validateData()) return;

    var jsonStr = {
        Roll_No: $("#rollNo").val(),
        Full_Name: $("#fullName").val(),
        Class: $("#class").val(),
        Birth_Date: $("#birthDate").val(),
        Address: $("#address").val(),
        Enrollment_Date: $("#enrollDate").val()
    };

    var updateReq = createUPDATERecordRequest(
        connToken,
        JSON.stringify(jsonStr),
        dbName,
        relName,
        $("#rollNo").val()
    );

    executeCommandAtGivenBaseUrl(
        updateReq,
        "http://api.login2explore.com:5577",
        "/api/iml"
    );

    alert("Student Updated Successfully");
    resetForm();
}

