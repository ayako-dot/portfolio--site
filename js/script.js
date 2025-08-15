(function() {
	try {
		if (sessionStorage && !sessionStorage.getItem('IsThisFirstTime_Log_From_LiveServer')) {
			console.log('Live reload enabled.');
			sessionStorage.setItem('IsThisFirstTime_Log_From_LiveServer', true);
		}
	} catch (e) {
		console.error('SessionStorage is not available or an error occurred:', e);
	}
})();


jQuery(document).ready(function() {
  // ドロワーメニューの開閉処理
  jQuery("#js-drawer-icon").on("click", function(e) {
      e.preventDefault();
      jQuery(this).toggleClass("is-checked");
      jQuery("#js-drawer-content").toggleClass("is-checked");
  });
   // ドロワーメニューのリンククリック時にドロワーを閉じる
  jQuery(".drawer__link").on("click", function() {
      jQuery("#js-drawer-icon").removeClass("is-checked");
      jQuery("#js-drawer-content").removeClass("is-checked");
      // 通常のリンク遷移はそのまま
  });

  // アコーディオンの開閉処理
  jQuery(".js-accordion").on("click", function(e) {
      e.preventDefault();
      const $box = jQuery(this).closest(".qa-box");
      
      // アニメーションとクラスの操作を一度に行う
      $box.toggleClass("is-open").find(".qa-box__body").slideToggle();

      // 親要素 .qa-box__head にもクラスを切り替える
      jQuery(this).toggleClass("is-open");
  });
});


