import {useState} from "react";
interface  Props{
    close:() => void;
}

const EditProfile = ({close}:Props) => {
    const [firstName, setFirstName] = useState<string>('');
    const [lastName, setLastName] = useState<string>('');

    const handleClickSave = () => {
        // TODO Implement save and close logic
        alert('Save and Close clicked')
        close()
    }

    const handleClickClear = () => {
        // TODO Implement close logic
        setFirstName('')
        setLastName('')
    }


    return (
        <div>
            <label>First name:
                <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                />
            </label>
            <label>Last name:
                <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                />
            </label>
            <button onClick={handleClickSave}>Save and Close</button>
            <button onClick={close}>Close without saving</button>
            <button onClick={handleClickClear}>Clear</button>
        </div>
    );
};

export default EditProfile;