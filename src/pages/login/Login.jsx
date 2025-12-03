import styled from "styled-components";
import HeaderLogo from "../../components/header/HeaderLogo";
import Textarea_1 from "../../components/login/Textarea_1";
import LoginButton from "../../components/login/LoginButton";
import OptionButton from "../../components/login/OptionButton";
import LoginOption from "../../components/login/LoginOption";
import Facebook from "../../assets/login/logo_facebook.png";
import Instargram from "../../assets/login/logo_instargram.png";
import Twitter from "../../assets/login/logo_twitter.png";
import Naver from "../../assets/login/logo_naver.png";
import { useEffect, useState } from "react";
import NumberAuth from "../../components/login/NumberAuth";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import bgImage from "assets/images/bg_karina_2.jpg";
import ToggleButton from "components/login/ToggleButton";
import { useDispatch } from "react-redux";
// 'login' 액션의 이름을 'loginAction'으로 변경하여 가져옵니다.
import { login as loginAction } from "../../store/authSlice";

// ... (styled-components 코드는 이전과 동일)
const LoginArea = styled.div`
  /* 기존 스타일은 변경 없습니다 */
  width: 100vw;
  height: 100vh;
  display: flex; /* Flex 컨테이너 설정 */
  flex-direction: column;
  justify-content: center; /* 수평 중앙 정렬 */
  align-items: center; /* 수직 중앙 정렬 */
  margin: 0;
  padding: 0;
  background: #19181d;
  .mb-5 {
    margin-bottom: 5px;
  }
  a {
    color: black;
  }
  #loginContainer {
    width: 70%;
    height: 70%;
    border-radius: 1rem 1rem 1rem 1rem;
    font-size: 17px;
    background-image: url(${bgImage});
    background-repeat: no-repeat;
    background-position: center center;
    background-size: cover;
  }
  #loginContent {
    width: 45%;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    border-radius: 1rem 0rem 0rem 1rem;
    background: rgba(255, 255, 255, 0.8);
  }
  #header_logo {
    font-size: 180% !important;
    font-weight: bold;
    color: black;
  }
  .login_subtitle {
    width: 70%;
    height: 1.2rem;
    color: #000000;
    text-align: center;
    font: 500 01rem "ABeeZee-Regular";
  }
  .ul-user-option {
    width: 70%;
    display: flex;
    justify-content: space-evenly;
    align-items: center;
    font: 10%;
  }
  .li-col-line {
    height: 1.35rem;
    border-left: 0.1rem solid #afafaf;
  }
  .txt-sns-login {
    color: #d8d8d8;
    text-align: center;
    font: 400 0.7rem "ABeeZee-Regular";
  }
  .user-login-option {
    width: 70%;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .user-login-option * {
    margin-right: 10px;
  }
  #test_div {
    font: 400 70px "ABeeZee-Regular";
    color: red;
  }
  .login-contnent {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .login-contnent * {
    margin: 2px 0px;
  }
  #header_logo {
    font-size: 3rem;
  }
  #toggle_content {
    width: 70%;
    hight: auto;
    display: flex;
    align-content: center;
    align-items: center;
    justify-content: space-between;
  }
  #toggleTitle {
    font: 400 0.7rem "ABeeZee-Regular";
  }
`;

const Login = () => {
  const [currentView, setCurrentView] = useState("login");
  const [userId, setUserId] = useState("");
  const [userName, setUserName] = useState("");
  const [userPassword, setUserPassword] = useState("");
  const [userPasswordCheck, setUserPasswordCheck] = useState("");
  const [userPhoneNumber, setUserPhoneNumber] = useState("");
  const [duplicatedId, setDuplicatedId] = useState(false);
  const [duplicatedName, setDuplicatedName] = useState(false);
  const [saveId, setSaveId] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // (다른 useEffect 및 함수들은 변경 없이 그대로 둡니다)
  useEffect(() => {
    const saved = localStorage.getItem("savedUserId");
    if (saved) {
      setUserId(saved);
      setSaveId(true);
    }
  }, []);

  useEffect(() => {
    setDuplicatedId(false);
  }, [userId]);

  useEffect(() => {
    setDuplicatedName(false);
  }, [userName]);

  // =================================================================
  // ★★★★★ 로그인 함수 로직 변경 ★★★★★
  // =================================================================
  const login = async (e) => {
    e.preventDefault();
    try {
      // 1. 로그인 요청을 보내 토큰을 받습니다.
      const loginResponse = await axios.post(
        "http://localhost:9998/twinstar/user/login",
        { userId: userId, userPassword: userPassword },
        { withCredentials: true }
      );

      const { token } = loginResponse.data;

      if (token) {
        // 아이디 저장 로직
        if (saveId) {
          localStorage.setItem("savedUserId", userId);
        } else {
          localStorage.removeItem("savedUserId");
        }
        localStorage.setItem("accessToken", token);

        // 2. 로그인 성공 시, 받은 토큰으로 프로필 정보를 바로 요청합니다.
        const profileResponse = await axios.get("http://localhost:9998/twinstar/user/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        // 3. 백엔드에서 받은 '전체' 사용자 정보로 Redux 상태를 업데이트합니다.
        dispatch(loginAction(profileResponse.data));

        // 4. 메인 페이지로 이동합니다.
        navigate("/twinStar/presentation"); // 혹은 원하는 다른 경로로 이동
      } else {
        alert("로그인에 실패했습니다. 아이디나 비밀번호를 확인해주세요.");
      }
    } catch (error) {
      console.error("Login process failed:", error);
      alert("로그인 중 오류가 발생했습니다. 서버 상태를 확인해주세요.");
    }
  };
  // (signup, checkUserId 등 다른 함수들은 변경 없이 그대로 둡니다)
  const signup = (e) => {
    // 기본 이벤트 방지
    e.preventDefault();
    const pwsame = userPassword === userPasswordCheck;

    // 중복 체크 상태 확인
    if (!duplicatedId && !duplicatedName && !pwsame) {
      alert("아이디와 이름 중복체크 및 비밀번호를 확인해주세요.");
      return;
    }

    if (!duplicatedId) {
      alert("아이디 중복체크를 해주세요.");
      return;
    }

    if (!duplicatedName) {
      alert("이름 중복체크를 해주세요.");
      return;
    }

    if (!pwsame) {
      alert("비밀번호가 서로 다릅니다.");
      return;
    }

    // 중복 체크 통과 시 서버로 데이터 전송
    axios
      .post(
        "http://localhost:9998/twinstar/user/sign-up",
        {
          userId: userId,
          userPassword: userPassword,
          userPhoneNumber: userPhoneNumber,
          userName: userName,
        },
        { withCredentials: true }
      )
      .then(() => {
        alert("회원가입 성공!! 로그인 페이지로 이동합니다.");
        setCurrentView("login");
        setDuplicatedId(false);
        setDuplicatedName(false);
      })
      .catch((err) => {
        console.log(err + "중복 체크 후 회원가입 해주세요.");
        setDuplicatedId(false);
        setDuplicatedName(false);
      });
  };

  // 아이디 중복체크
  const checkUserId = (e) => {
    //기본 이벤트 방지
    e.preventDefault();
    const id = document.querySelector('input[name="signup-userId"]').value;
    // id가 null이거나 빈 값일 경우 처리
    if (!id) {
      alert("아이디를 입력해주세요.");
      return;
    }

    axios
      .post(
        "http://localhost:9998/twinstar/user/check-id",
        {
          userId: userId,
        },
        { withCredentials: true }
      )
      .then((res) => {
        const text = res.data
          ? "사용 불가능한 아이디 입니다."
          : (() => {
              setDuplicatedId(true); // res.data가 false일 때 실행
              return "사용 가능한 아이디입니다.";
            })();
        alert(text);
      })
      .catch(function (err) {
        console.log(err);
      });
  };

  //이름 중복체크
  const checkUserName = (e) => {
    e.preventDefault();
    const name = document.querySelector('input[name="signup-name"]').value;
    if (!name) {
      alert("이름을 입력해주세요.");
      return;
    }

    axios
      .post(
        "http://localhost:9998/twinstar/user/check-name",
        {
          userName: userName,
        },
        { withCredentials: true }
      )
      .then((res) => {
        const text = res.data
          ? "현재 다른 사용자가 사용중입니다."
          : (() => {
              setDuplicatedName(true);
              return "사용 가능한 이름입니다.";
            })();
        alert(text);
      })
      .catch(function (err) {
        console.log(err);
      });
  };

  const findPassword = (e) => {
    e.preventDefault();
    axios
      .post(
        "http://localhost:9998/twinstar/user/findPassword",
        {
          userId: userId,
        },
        {
          withCredentials: true,
        }
      )
      .then((res) => {
        if (res.data === true) {
          // 아이디가 존재하면 비밀번호 재설정 페이지로 이동
          alert("아이디가 존재합니다. 비밀번호를 재설정해주세요.");
          setCurrentView("reset-password");
        } else {
          // 아이디가 존재하지 않으면 회원가입 페이지로 이동
          alert("존재하지 않는 아이디입니다. 회원가입 페이지로 이동합니다.");
          setCurrentView("signup");
        }
      })
      .catch((err) => {
        alert("확인 오류" + err);
      });
  };
  const findId = (e) => {
    e.preventDefault();
    axios
      .post(
        "http://localhost:9998/twinstar/user/findId",
        {
          userPhoneNumber: userPhoneNumber,
        },
        {
          withCredentials: true,
        }
      )
      .then((res) => {
        if (res.status === 200) {
          alert(`회원님의 아이디는 ${res.data} 입니다.`);
          setCurrentView("login");
        }
      })
      .catch((err) => {
        if (err.response) {
          const statusCode = err.response.status;
          if (statusCode === 404) {
            alert("존재하지 않는 전화번호입니다. 회원가입 페이지로 이동합니다.");
            setCurrentView("signup");
          } else {
            alert(`서버 오류가 발생했습니다: ${err.message}`);
            setCurrentView("login");
          }
        } else {
          alert("네트워크 연결 오류 또는 서버 응답을 받을 수 없습니다.");
          setCurrentView("login");
        }
      });
  };

  const resetPassword = (e) => {
    e.preventDefault();

    if (userPassword !== userPasswordCheck) {
      alert("비밀번호가 서로 다릅니다. 다시 확인해주세요.");
      return;
    }
    axios
      .post(
        "http://localhost:9998/twinstar/user/resetPassword",
        {
          userId: userId,
          userPassword: userPassword,
        },
        {
          withCredentials: true,
        }
      )
      .then(() => {
        alert("비밀번호가 성공적으로 재설정되었습니다. 로그인 페이지로 이동합니다.");
        setCurrentView("login");
        setUserId("");
        setUserPassword("");
        setUserPasswordCheck("");
      })
      .catch((err) => {
        alert("비밀번호 재설정 실패: " + err);
      });
  };
  // 렌더링 함수는 변경 없이 그대로 사용합니다.
  const renderContent = () => {
    switch (currentView) {
      case "login":
        return (
          <>
            <HeaderLogo />
            <div className="login_subtitle">Mixing various fashions into one</div>
            <Textarea_1
              title={"아이디"}
              text={"WRITE YOUR ID"}
              name="userId"
              value={userId}
              change={(e) => setUserId(e.target.value)}
            />
            <div className="mb-5" />
            <div id="toggle_content">
              <ToggleButton saveId={saveId} setSaveId={setSaveId} userId={userId} />
              <div id="toggleTitle">아이디 저장</div>
            </div>
            <Textarea_1
              title={"비밀번호"}
              text={"WRITE YOUR PASSWORD"}
              name="userPwd"
              change={(e) => setUserPassword(e.target.value)}
            />
            <div className="mb-5" />
            <LoginButton value="로그인" onClick={login} />
            <div className="mb-5" />
            <div className="ul-user-option">
              <OptionButton text="회원가입" onClick={() => setCurrentView("signup")} />
              <div className="li-col-line"></div>
              <OptionButton text="비밀번호 찾기" onClick={() => setCurrentView("find-password")} />
              <div className="li-col-line"></div>
              <OptionButton text="아이디 찾기" onClick={() => setCurrentView("find-id")} />
            </div>
            <div className="txt-sns-login">Or Sign Up Using</div>
            <div className="user-login-option">
              <LoginOption src={Facebook} width="11%" height="auto" />
              <LoginOption src={Instargram} width="11%" height="auto" />
              <LoginOption src={Twitter} width="11%" height="auto" />
              <LoginOption src={Naver} width="11%" height="auto" />
            </div>
          </>
        );
      case "signup":
        return (
          <>
            <div className="login_subtitle">회원가입</div>
            <div className="login-contnent">
              <Textarea_1
                title={"아이디"}
                text={"PLEASE ENTER YOUR DESIRED ID"}
                name="signup-userId"
                color={"#8A2BE2"}
                change={(e) => setUserId(e.target.value)}
              />
              <NumberAuth onClick={checkUserId} color={"#8A2BE2"} text={"중복체크"} />
              <Textarea_1
                title={"비밀번호"}
                text={"PLEASE ENTER YOUR DESIRED PASSWORD"}
                name="signup-password"
                color={"#8A2BE2"}
                change={(e) => setUserPassword(e.target.value)}
              />
              <Textarea_1
                title={"비밀번호 확인"}
                text={"PLEASE ENTER YOUR DESIRED PASSWORD"}
                name="signup-password-2"
                color={"#8A2BE2"}
                change={(e) => setUserPasswordCheck(e.target.value)}
              />
              <Textarea_1
                title={"전화번호"}
                text={"PLEASE ENTER YOUR PHONE NUMBER"}
                name="signup-number"
                color={"#8A2BE2"}
                change={(e) => setUserPhoneNumber(e.target.value)}
              />
              <NumberAuth
                onClick={() => setCurrentView("login")}
                color={"#8A2BE2"}
                text={"본인인증"}
              />
              <Textarea_1
                title={"이름"}
                text={"PLEASE ENTER YOUR NAME"}
                name="signup-name"
                color={"#8A2BE2"}
                change={(e) => setUserName(e.target.value)}
              />
              <NumberAuth onClick={checkUserName} color={"#8A2BE2"} text={"중복체크"} />
            </div>
            <div className="mb-5" />
            <LoginButton value="회원가입" color="#8A2BE2" onClick={signup} />
            <div className="mb-5" />
            <div className="ul-user-option">
              <OptionButton
                text="로그인"
                onClick={() => setCurrentView("login")}
                color={"#8A2BE2"}
              />
              <div className="li-col-line"></div>
              <OptionButton
                text="비밀번호 찾기"
                onClick={() => setCurrentView("find-password")}
                color={"#8A2BE2"}
              />
              <div className="li-col-line"></div>
              <OptionButton
                text="아이디 찾기"
                onClick={() => setCurrentView("find-id")}
                color={"#8A2BE2"}
              />
            </div>
          </>
        );
      case "find-password":
        return (
          <>
            <div className="login_subtitle">비밀번호 찾기</div>
            <Textarea_1
              title={"아이디"}
              text={"PLEASE ENTER YOUR DESIRED ID"}
              name="signup-userId"
              color={"#E53935"}
              change={(e) => setUserId(e.target.value)}
            />
            <div className="mb-5" />
            <LoginButton value="비밀번호 찾기" color="#E53935" onClick={findPassword} />
            <div className="mb-5" />
            <div className="ul-user-option">
              <OptionButton
                text="로그인"
                onClick={() => setCurrentView("login")}
                color={"#E53935"}
              />
              <div className="li-col-line"></div>
              <OptionButton
                text="회원가입"
                onClick={() => setCurrentView("signup")}
                color={"#E53935"}
              />
              <div className="li-col-line"></div>
              <OptionButton
                text="아이디 찾기"
                onClick={() => setCurrentView("find-id")}
                color={"#E53935"}
              />
            </div>
          </>
        );
      case "find-id":
        return (
          <>
            <div className="login_subtitle">아이디 찾기</div>
            <Textarea_1
              title={"전화번호"}
              text={"PLEASE ENTER YOUR PHONE NUMBER"}
              name="signup-number"
              color={"#28A745"}
              change={(e) => setUserPhoneNumber(e.target.value)}
            />
            <div className="mb-5" />
            <LoginButton value="비밀번호 찾기" color="#28A745" onClick={findId} />
            <div className="mb-5" />
            <div className="ul-user-option">
              <OptionButton
                text="로그인"
                onClick={() => setCurrentView("login")}
                color={"#28A745"}
              />
              <div className="li-col-line"></div>
              <OptionButton
                text="회원가입"
                onClick={() => setCurrentView("signup")}
                color={"#28A745"}
              />
              <div className="li-col-line"></div>
              <OptionButton
                text="비밀번호 찾기"
                onClick={() => setCurrentView("find-password")}
                color={"#28A745"}
              />
            </div>
          </>
        );
      case "reset-password":
        return (
          <>
            <div className="login_subtitle">비밀번호 재설정</div>
            <div className="login-contnent">
              <Textarea_1
                title={"새 비밀번호"}
                text={"새로운 비밀번호를 입력해주세요"}
                name="new-password"
                color={"#E53935"}
                change={(e) => setUserPassword(e.target.value)}
              />
              <Textarea_1
                title={"비밀번호 확인"}
                text={"비밀번호를 다시 한번 입력해주세요"}
                name="new-password-confirm"
                color={"#E53935"}
                change={(e) => setUserPasswordCheck(e.target.value)}
              />
            </div>
            <div className="mb-5" />
            <LoginButton value="비밀번호 재설정" color="#E53935" onClick={resetPassword} />
          </>
        );
      default:
        return null;
    }
  };

  return (
    <LoginArea>
      <div id="loginContainer">
        <div id="loginContent">{renderContent()}</div>
      </div>
    </LoginArea>
  );
};

export default Login;
