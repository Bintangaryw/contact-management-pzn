import Swal from "sweetalert2";

export const alertSuccess = async (message) => {
    return Swal.fire({
        icon: "success",
        title: "Success",
        text: message,
    });
};
export const alertError = async (message) => {
    return Swal.fire({
        icon: "error",
        title: "Ups",
        text: message,
    });
};

export const alertConfirm = async (message) => {
    const isConfirmed = Swal.fire({
        icon: "warning",
        title: "Are you sure?",
        text: message,
        showCancelButton: true,
        confirmButtonText: "Yes",
        confirmButtonColor: "#d33",
        cancelButtonColor: "#3085d6",
        cancelButtonText: "No",
    });

    return isConfirmed;
};
