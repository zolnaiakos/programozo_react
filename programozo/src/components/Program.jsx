import {useState} from "react";
export default function Program(){
    const [formData, setFormData] = useState({
        username: "",
        password: "",
        gender: "",
        skill: [],
        fruit: "banana",
        comment: ""
    })
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);

        console.log("Username:", formData.username);
        console.log("Password:", formData.password);
        console.log("Gender:", formData.gender);
        console.log("Skills:", formData.skill);
        console.log("Fruit:", formData.fruit);
        console.log("Comment:", formData.comment);
    }
    return(
         <div className="form-container">
        <form onSubmit={handleSubmit} method="post">


            <fieldset>
                <legend>Login</legend>
                <label className="label-block" htmlFor="username">Username*</label>
                <input type="text" id="username" value={formData.username} onChange={(e) => setFormData({...formData, username: e.target.value})} name="username" />

                <label className="label-block" htmlFor="password">Password*</label>
                <input type="password" id="password" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} name="password" />
            </fieldset>

            <fieldset>
                <legend>Gender*</legend>
                <div className="inline-group">
                    <label><input type="radio" name="gender" value="male" checked={formData.gender === "male"} onChange={(e) => setFormData({...formData, gender: e.target.value})} /> Male</label>
                    <label><input type="radio" name="gender" value="female" checked={formData.gender === "female"} onChange={(e) => setFormData({...formData, gender: e.target.value})} /> Female</label>
                </div>
            </fieldset>

  
            <fieldset>
                <legend>Programming Skill</legend>
                <div className="inline-group">
                    <label><input type="checkbox" name="skill" value="java" checked={formData.skill.includes("java")} onChange={(e) => {
                        const newSkills = e.target.checked 
                            ? [...formData.skill, e.target.value] 
                            : formData.skill.filter(s => s !== e.target.value);
                        setFormData({...formData, skill: newSkills});
                    }} /> Java</label>
                    <label><input type="checkbox" name="skill" value="cpp" checked={formData.skill.includes("cpp")} onChange={(e) => {
                        const newSkills = e.target.checked 
                            ? [...formData.skill, e.target.value] 
                            : formData.skill.filter(s => s !== e.target.value);
                        setFormData({...formData, skill: newSkills});
                    }} /> C++</label>
                    <label><input type="checkbox" name="skill" value="csharp" checked={formData.skill.includes("csharp")} onChange={(e) => {
                        const newSkills = e.target.checked 
                            ? [...formData.skill, e.target.value] 
                            : formData.skill.filter(s => s !== e.target.value);
                        setFormData({...formData, skill: newSkills});
                    }} /> C#</label>
                </div>
            </fieldset>


            <fieldset>
                <legend>Fruit</legend>
                <label htmlFor="fruit">Choose a fruit: </label>
                <select id="fruit" name="fruit" value={formData.fruit} onChange={(e) => setFormData({...formData, fruit: e.target.value})}>
                    <option value="apple">Apple</option>
                    <option value="banana">Banana</option>
                    <option value="orange">Orange</option>
                </select>
            </fieldset>


            <textarea name="comment" value={formData.comment} onChange={(e) => setFormData({...formData, comment: e.target.value})} placeholder="Enter your comment here"></textarea>


            <div className="button-group">
                <input type="submit" value="SEND" />
                <input type="reset" value="RESET" />
            </div>

        </form>
    </div>
    )
}