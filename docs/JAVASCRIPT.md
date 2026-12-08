# JavaScriptで学んだこと

# 検索欄を追加する場所を取得
```
const searchArea = document.getElementById("search-area");
```
HTMLの中から search-area というIDが付いてる場所を探す
例えばHTMLに次の記述があるとする
```
<div id="search-area"></div>
```
この場所をJavaScriptで取得している
- document : 現在のWebページ
- getElementById() : 指定したIDの要素を取得
- saerchArea : 取得した場所を保存する変数
検索欄を設置する場所を取得している

# 入力欄を作成
```
const searchInput =document.createElement("input");
```
createElement()は、新しいHTML要素を作成する命令
"input"を指定してるので、文字を入力できる欄を作成

# 入力欄の種類を設定
```
searchInput.type = "text";
```
入力欄の種類を指定
textは普通の文字を入力する設定

# 入力欄に説明を表示
```
searchInput.placeholder = "旧車の名前やメーカーを入力";
```
placeholderは、入力欄の中に薄い文字で説明を表示する設定

# HTMLぺージに入力欄を追加
```
searchArea.appendChild(searchInput);
```
appendChild()は、指定した場所にHTML要素を追加する命令
今回は、
- searchArea : 追加する場所
- searchInput : 追加する入力欄
作成した入力欄をWebページに表示させる

# 検索機能の部分
# 入力されたときに処理を実行する
```
searchInput.addEventListener("input", function(){ 

});
```
addEventListener() は、特定の動作が起きたときに処理を実行する命令
今回は"input"を指定している
これは、文字が入力されたり削除されたりしたときに実行される
function() は、入力されたときに実行する処理の中身を表してる

# 入力された文字を取得する
```
const keyword = searchInput.value.toLowerCase();
```
searchInput 　検索入力欄
.value              入力された文字を取得
.toLowerCase()    英語の大文字を小文字に変換
keyword         検索文字を保存する変数
例えば、TOYOTAと入力した場合toyotaに変換される
これによって、英語の大文字・小文字を区別せず検索できる

# 車の情報をすべて取得する
```
const cars = document.querySelectorAll("#car-list li");
```
querySelectorAll は、指定した条件に合うHTML要素をすべて取得する命令
"#car-list li" は
- IDがcar-listの要素
- その中にあるリスト項目
を表す

# 旧車を一つずつ調べる
```
cars.forEach(function(car) { 
    
});
```
forEach() は、複数データを1つずつ順番に処理する命令
ここで出てくる car は、今調べている1台分の旧車の情報を表す変数

# 車の名前を取得する
```
const carName = car.textContent.toLowerCase();
```
1台分の旧車の情報から文字を取得
textContent は、 HTML要素の中に書かれている文字を取得する命令
```
.toLowerCase()
```
英語を小文字に変換する
取得した文字はcarNameという変数に保存される

# 検索キーワードが含まれているか確認する
```
if (carName.includes(keyword)) {
```
検索したい文字が車の名前に含まれているかの確認
includens() は、指定した文字が含まれているかを調べる命令
含まれている場合はture、含まれていない場合はfalseになる
ifは条件によって処理を分ける命令
車の名前に検索キーワードが含まれいたら、次の処理を実行

# キーワードが含まれていたら表示する
```
car.style.display = "";
```
検索に一致した旧車を表示
`style.display` は、HTML要素を表示するか、非表示にするかを設定するもの
JavaScriptで設定した表示・非表示の指定を解除して、HTML本来の表示方法に戻すという意味

# キーワードが含まれていなかったら非表示にする
```
} else {
    car.style.display = "none";
}
```
`else` は、ifの条件に当てはまらなかった場合に実行する処理。
検索キーワードが車の名前に含まれていなかった場合に実行される
`display = "none"` は、その車の情報を非表示にする設定
