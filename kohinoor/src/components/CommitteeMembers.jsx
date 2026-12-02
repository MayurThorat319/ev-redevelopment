import React from "react";
import styles from "./committeemembers.module.css";
import stylesAbt from "./about.module.css";

const mainMembers = [
  {
    id: 1,
    name: "MR. DILIP LAXMAN NAIK",
    designation: "CHAIRMAN",
    image: "/kohinoor/images/chairman.jpeg",
  },
  {
    id: 2,
    name: "MR. MAHAVIR RAJGONDA SANGAVE",
    designation: "SECRETARY",
    image: "/kohinoor/images/secretary.jpeg",
  },

  {
    id: 3,
    name: "MR. SAHEBRAO SAKHARAM MEMANE",
    designation: "TREASURER",
    image: "/kohinoor/images/treasurer.jpeg",
  },
];

const members = [
  {
    id: 1,
    name: "MR. ARUN CHANNAPPA LANDGE",
    image: "/kohinoor/images/ARUN CHANNAPPA LANDGE.jpeg",
  },
  {
    id: 2,
    name: "MR. BHAGWAT HARIBA PAWAR",
    image: "/kohinoor/images/BHAGWAT HARIBA PAWAR.jpeg",
  },
  {
    id: 3,
    name: "MR. DEVIDAS BAJIRAO GAIKWAD",
    image: "/kohinoor/images/DEVIDAS BAJIRAO GAIKWAD.jpeg",
  },
  {
    id: 4,
    name: "MR. GULAB SHIVRAM BHAWAR",
    image: "/kohinoor/images/GULAB SHIVRAM BHAWAR.jpeg",
  },
  {
    id: 5,
    name: "MR. JAYSINGH RAJARAM DANGARNE",
    image: "/kohinoor/images/JAYSINGH RAJARAM DANGARNE.jpeg",
  },
  {
    id: 6,
    name: "MS. RESHMA SHANKAR PATIL",
    image: "/kohinoor/images/RESHMA SHANKAR PATIL.jpeg",
  },
  {
    id: 7,
    name: "MR. MANIK PANDURANG TARU",
    image: "/kohinoor/images/MANIK PANDURANG TARU.jpeg",
  },
  {
    id: 8,
    name: "MR. SANJAY RAGHUNATH SURVE",
    image: "/kohinoor/images/SANJAY RAGHUNATH SURVE.jpg",
  },
  {
    id: 9,
    name: "MR. SHAMRAO RAMCHANDRA PAWAR",
    image: "/kohinoor/images/SHAMRAO RAMCHANDRA PAWAR.jpeg",
  },
  {
    id: 10,
    name: "MS. VAISHALI MAHADEO MISTRY",
    image: "/kohinoor/images/VAISHALI MAHADEO MISTRY.jpg",
  },
];
//2001
const CommitteeMembers = () => {
  return (
    <div className={stylesAbt.commContainer}>
      <div className={stylesAbt.commHeadline}>
        <span className={stylesAbt.leftdesigns}>
          <img src="/kohinoor/images/sidedesigns.png" alt="side" />
        </span>
        Committee Members
        <span className={stylesAbt.rightdesigns}>
          <img src="/kohinoor/images/sidedesigns.png" alt="side" />
        </span>
      </div>
      <div className={styles.mainMembersContainer}>
        {mainMembers.map((member) => (
          <div key={member.id}>
            <div className={styles.mainMemberCard}>
              <img
                src={member.image}
                alt={member.name}
                className={styles.memberImage}
              />
            </div>
            <div className={styles.mainMemberName}>{member.name}</div>
            <div className={styles.memberDesignation}>
              ~ {member.designation}
            </div>
          </div>
        ))}
      </div>

      <div className={styles.membersContainer}>
        {members.map((member) => (
          <div key={member.id} className={styles.memberCard2}>
            <div className={styles.memberCard}>
              <img
                src={member.image}
                alt={member.name}
                className={styles.memberImage}
              />
            </div>
            <div className={styles.memberName}>{member.name}</div>
          </div>
        ))}
      </div>

      <div className={stylesAbt.partitionDes}>
        <img src="/kohinoor/images/partition.png" alt="image" width={300} />
      </div>
    </div>
  );
};

export default CommitteeMembers;
