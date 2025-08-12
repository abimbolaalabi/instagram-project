import React from 'react';

const suggestions = [
    {
        username: "adenike68297",
        text: "Suggested for you",
        btn: "Follow",
        img: "https://randomuser.me/api/portraits/women/65.jpg"
    },
    {
        username: "callme_jaykennie",
        text: "Followed by champades + 3 more",
        btn: "Follow",
        img: "https://randomuser.me/api/portraits/men/12.jpg"
    },
    {
        username: "_esther98",
        text: "Followed by isaacboluex + 5 more",
        btn: "Follow",
        img: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
        username: "emperort_15",
        text: "Followed by omolaraeni___ + 4 more",
        btn: "Follow",
        img: "https://randomuser.me/api/portraits/men/33.jpg"
    },
    {
        username: "adedoja_28",
        text: "Suggested for you",
        btn: "Follow",
        img: "https://randomuser.me/api/portraits/women/21.jpg"
    }
];

const Right = () => {
    return (
        <div style={{ width: "320px", fontFamily: "sans-serif", fontSize: "14px", color: "black", paddingTop: "30px", marginLeft: "40px" }}>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
                <div style={{ display: "flex", alignItems: "center" }}>
                    <img src="/ib.jpeg" alt="profile" style={{ width: "56px", height: "56px", borderRadius: "50%" }} />
                    <div style={{ marginLeft: "10px" }}>
                        <p style={{ fontWeight: "bold", margin: 0 }}>bromid_abimbola</p>
                        <p style={{ color: "gray", margin: 0 }}>bromid abimbola ade</p>
                    </div>
                </div>
                <p style={{ color: "#0095f6", fontWeight: "500", cursor: "pointer" }}>Switch</p>
            </div>


            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                <p style={{ color: "gray", fontWeight: "500" }}>Suggested for you</p>
                <p style={{ fontWeight: "bold", cursor: "pointer" }}>See All</p>
            </div>


            {suggestions.map((user, index) => (
                <div key={index} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "15px" }}>
                    <div style={{ display: "flex", alignItems: "center" }}>
                        <img src={user.img} alt={user.username} style={{ width: "40px", height: "40px", borderRadius: "50%" }} />
                        <div style={{ marginLeft: "10px" }}>
                            <p style={{ fontWeight: "500", margin: 0 }}>{user.username}</p>
                            <p style={{ color: "gray", margin: 0 }}>{user.text}</p>
                        </div>
                    </div>
                    <p style={{ color: "#0095f6", fontWeight: "500", cursor: "pointer" }}>{user.btn}</p>
                </div>
            ))}



            <div style={{ marginTop: "20px", color: "gray", fontSize: "12px", lineHeight: "1.6" }}>
                <p>About · Help · Press · API · Jobs · Privacy · Terms</p>
                <p>Locations · Language · Meta Verified</p>
                <p>© 2025 INSTAGRAM FROM META</p>
            </div>
        </div>
    );
};

export default Right;
