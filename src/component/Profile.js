import React from "react";

export default Profile = ({ data, setData }) => {
  const onChangeInput = (e) => {
    setData((pre) => ({
      ...pre,
      [e.target.name]: e.target.value,
    }));
  };

  console.log(data.age);

  //   const validation = (e) => {
  //     if (e.target.value !== e.target.type) {
  //       return false;
  //     } else {
  //       return true;
  //     }
  //   };
  const [errors, setErrors] = React.useState({});

  console.log(errors);

  const validateForm = () => {
    console.log("validate start");
    let tempErrors = {};

    if (!data.name || data.name.length < 2) {
      tempErrors.name = "Name is required";
    }

    if (!data.age) {
      tempErrors.age = "Age is required";
    } else if (isNaN(data.age)) {
      tempErrors.age = "Age must be a number";
    }

    if (!data.email) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(data.email)) {
      tempErrors.email = "Invalid email format";
    }

    setErrors(tempErrors);

    return Object.keys(tempErrors).length === 0; // return true if no errors
  };

  return (
    <div>
      <p style={{ fontWeight: "bold" }}>Profile page</p>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <label htmlFor="name">
          {" "}
          Name
          <input
            id="name"
            type="text"
            name="name"
            value={data.name}
            onChange={(e) => onChangeInput(e)}
          />
        </label>
        {errors["name"] && <p> {errors["name"]} </p>}
        <label htmlFor="age">
          {" "}
          age
          <input
            id="age"
            type="number"
            name="age"
            value={data.age}
            onChange={(e) => onChangeInput(e)}
          />
        </label>
        {errors["age"] && <p> {errors["age"]} </p>}
        <label htmlFor="Email">
          {" "}
          Email
          <input
            id="email"
            type="email"
            name="email"
            value={data.email}
            onChange={(e) => onChangeInput(e)}
          />
        </label>

        {errors["email"] && <p> {errors["email"]} </p>}

        <button onClick={() => validateForm()}>next</button>
      </div>
    </div>
  );
};
