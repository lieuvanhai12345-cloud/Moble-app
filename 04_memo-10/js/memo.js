"use strict";


let currentAudio = null;

let errorSound = new Audio("./sound/error.mp3");
let confirmSound = new Audio("./sound/confirm.mp3");
let successSound = new Audio("./sound/success.mp3");
let cancelSound = new Audio("./sound/cancel.mp3");
let typingSound = new Audio("./sound/typing.mp3");

function soundControl(w_sound) {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
  }

  w_sound.currentTime = 0;

  w_sound.play().catch(function (error) {
    console.log("Audio playback error:", error);
  });

  currentAudio = w_sound;
}

window.addEventListener(
  "DOMContentLoaded",
  function () {
    //
    if (typeof localStorage === "undefined") {
      window.alert("このブラウザはlocal storage機能が実装されていません");
      return;
    } else {
     
      viewStorage();
      saveLocalStorage();
      delLocalStorage();
      allClearLocalStorage();
      selectTable();
      // Typing sound
      const textKey = document.getElementById("textKey");
      const textMemo = document.getElementById("textMemo");

      [textKey, textMemo].forEach(function (input) {
        input.addEventListener("keydown", function (e) {
          if (
            e.key.length === 1 ||
            e.key === "Backspace" ||
            e.key === "Delete"
          ) {
            typingSound.currentTime = 0;

            typingSound.play().catch(function (error) {
              console.log("Audio playback error:", error);
            });
          }
        });
      });
    }
  },
  false
);

function saveLocalStorage() {
  const save = document.getElementById("save");
  save.addEventListener(
    "click",
    function (e) {
      e.preventDefault();
      const key = document.getElementById("textKey").value;
      const value = document.getElementById("textMemo").value;

      if (key == "" || value == "") {
        soundControl(errorSound);

        Swal.fire({
          title: "Memo app",
          html: "Key, Memo はいずれも必須です。",
          type: "error",
          allowOutsideClick: false,
        });

        return;
      } else {
        let w_msg =
          "LocalStorageに\n 「" + key + " " + value + "」\n　保存しますか？";
        soundControl(confirmSound);

        Swal.fire({
          title: "Memo app",
          html: w_msg,
          type: "question",
          showCancelButton: true,
        }).then(function (result) {
          if (result.value === true) {
            localStorage.setItem(key, value);
            viewStorage();
            let w_msg =
              "LocalStorageに" + key + " " + value + "を保存しました。";
            soundControl(successSound);

            Swal.fire({
              title: "Memo app",
              html: w_msg,
              type: "success",
              allowOutsideClick: false,
            });
            document.getElementById("textKey").value = "";
            document.getElementById("textMemo").value = "";
          } else if (result.dismiss) {
            soundControl(cancelSound);
          }
        });
      }
    },
    false
  );
}

function delLocalStorage() {
  const del = document.getElementById("del");
  del.addEventListener(
    "click",
    function (e) {
      e.preventDefault();
      const chkbox1 = document.getElementsByName("chkbox1");
      const table1 = document.getElementById("table1");
      let w_cnt = 0;
      w_cnt = selectCheckBox("del");

      if (w_cnt >= 1) {
        let w_msg =
          "LocalStorageから選択されている" + w_cnt + "件を削除しますか？";
          soundControl(confirmSound);
        Swal.fire({
          title: "Memo app",
          html: w_msg,
          type: "question",
          showCancelButton: true,
        }).then(function (result) {
          if (result.value) {
            for (let i = 0; i < chkbox1.length; i++) {
              if (chkbox1[i].checked) {
                localStorage.removeItem(
                  table1.rows[i + 1].cells[1].firstChild.data
                );
              }
            }
            viewStorage();
            soundControl(successSound);

            let w_msg = " LocalStorageから" + w_cnt + "件を削除しました。";
            Swal.fire({
              title: "Memo app",
              html: w_msg,
              type: "success",
              allowOutsideClick: false,
            });
            document.getElementById("textKey").value = "";
            document.getElementById("textMemo").value = "";
          } else if (result.dismiss) {
            soundControl(cancelSound);
          }
        });
      }
    },
    false
  );

  const table1 = document.getElementById("table1");
  table1.addEventListener("click", (e) => {
    if (e.target.classList.contains("trash") === true) {
      let index = e.target.parentNode.parentNode.rowIndex;
      const key = table1.rows[index].cells[1].firstChild.data;
      const value = table1.rows[index].cells[2].firstChild.data;
      let w_delete = `LocalStorageから\n「${key} ${value}」\nを削除しますか？`;
      soundControl(confirmSound);
      Swal.fire({
        title: "Memo app",
        html: w_delete,
        type: "question",
        showCancelButton: true,
      }).then((result) => {
        if (result.value === true) {
          localStorage.removeItem(key);

          soundControl(successSound);
          viewStorage();
          let w_msg = `LocalStorageから${key} ${value}を削除(delete)しました！`;
          Swal.fire({
            title: "Memo app",
            html: w_msg,
            type: "success",
            allowOutsideClick: false,
          });
          document.getElementById("textKey").value = "";
          document.getElementById("textMemo").value = "";
        } else if (result.dismiss) {
          soundControl(cancelSound);
        }
      });
    }
  });
}

function allClearLocalStorage() {
  const allClear = document.getElementById("allClear");
  allClear.addEventListener(
    "click",
    function (e) {
      e.preventDefault();

      let w_msg =
        "LocalStorageのデータをすべて削除 (allCLear) します。\nよろしいでしょうか？";

      soundControl(confirmSound);

      Swal.fire({
        title: "Memo app",
        html: w_msg,
        type: "question",
        showCancelButton: true,
      }).then(function (result) {
        if (result.value) {
          localStorage.clear();
          viewStorage();
          let w_msg = " LocalStorageのデータをすべて削除 (allClear) しました。";

          soundControl(successSound);

          Swal.fire({
            title: "Memo app",
            html: w_msg,
            type: "success",
            allowOutsideClick: false,
          });
          document.getElementById("textKey").value = "";
          document.getElementById("textMemo").value = "";
        } else if (result.dismiss) {
          soundControl(cancelSound);
        }
      });
    },
    false
  );
}

function selectTable() {
  const select = document.getElementById("select");
  select.addEventListener(
    "click",
    function (e) {
      e.preventDefault();
      selectCheckBox("select");
    },
    false
  );
}

function selectCheckBox(mode) {
  let w_cnt = 0;
  const chkbox1 = document.getElementsByName("chkbox1");
  const table1 = document.getElementById("table1");
  let w_textKey = "";
  let w_textMemo = "";

  for (let i = 0; i < chkbox1.length; i++) {
    if (chkbox1[i].checked) {
      if (w_cnt === 0) {
        w_textKey = table1.rows[i + 1].cells[1].firstChild.data;
        w_textMemo = table1.rows[i + 1].cells[2].firstChild.data;
      }
      w_cnt++;
    }
  }

  document.getElementById("textKey").value = w_textKey;
  document.getElementById("textMemo").value = w_textMemo;

  if (mode === "select") {
    if (w_cnt === 1) {
      return w_cnt;
    } else {
      soundControl(errorSound);

      Swal.fire({
        title: "Memo app",
        html: "１つ選択してください。",
        type: "error",
        allowOutsideClick: false,
      });
    }
  }
  if (mode === "del") {
    

    if (w_cnt >= 1) {
      return w_cnt;
    } else {
      soundControl(errorSound);
      Swal.fire({
        title: "Memo app",
        html: "１つ選択してください。",
        type: "error",
        allowOutsideClick: false,
      });
    }
  }
}

function viewStorage() {
  const list = document.getElementById("list");

  while (list.rows[0]) list.deleteRow(0);

  for (let i = 0; i < localStorage.length; i++) {
    let w_key = localStorage.key(i);

    let tr = document.createElement("tr");
    let td1 = document.createElement("td");
    let td2 = document.createElement("td");
    let td3 = document.createElement("td");
    let td4 = document.createElement("td");
    list.appendChild(tr);
    tr.appendChild(td1);
    tr.appendChild(td2);
    tr.appendChild(td3);
    tr.appendChild(td4);

    td1.innerHTML = "<input name= 'chkbox1' type='CheckBox'>";
    td2.innerHTML = w_key;
    td3.innerHTML = localStorage.getItem(w_key);
    td4.innerHTML = "<img src='img/trash_icon.png' class='trash'>";
  }
  $("#table1").tablesorter({
    sortList: [[1, 0]],
  });

  $("#table1").trigger("update");
}
