import axios from "axios";

const handleSubmit = async (e, formData, setFormData) => {
    e.preventDefault();

    try {
        const response = await axios.post(
            "http://localhost:4000/api/auth/register",
            formData
        );

        console.log(response.data);

        // Form reset
        setFormData({
            username: "",
            password: "",
            email: "",
            phone: "",
            dob: ""
        });

    } catch (error) {
        console.log(error);
    }
};

export default handleSubmit;