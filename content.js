function getArticleText() {
  let emailBody = document.querySelector("div.a3s.aiL")
  if(!emailBody){
    emailBody = document.querySelector("div.a3s")
  }
  if(!emailBody){
    emailBody = document.querySelector('[role="listitem"] .ii.gt')
  }
  if(emailBody){
    return emailBody.innerText || emailBody.textContent
  }
  return null
}

chrome.runtime.onMessage.addListener((req, sender, sendResponse) => {
  if (req.type === "GET_EMAIL_TEXT") {
    const text = getArticleText();
    if(text){
      sendResponse({success:true,text})
    }
    else{
      alert("Open an email first")
      sendResponse({success:false,error:"No email found"})
    }
  }
  return true
});