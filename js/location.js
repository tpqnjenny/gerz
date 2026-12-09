// location map
$(function () {
  kakao.maps.load(function () {
    var container = document.getElementById("map");
    var address = "경기도 용인시 처인구 유림로 153";
    var position = new kakao.maps.LatLng(37.261126, 127.197642);
    var map = new kakao.maps.Map(container, {
      center: position,
      level: 3
    });
    var marker = new kakao.maps.Marker({ position: position });
    var geocoder = new kakao.maps.services.Geocoder();

    marker.setMap(map);
    map.addControl(new kakao.maps.ZoomControl(), kakao.maps.ControlPosition.RIGHT);

    geocoder.addressSearch(address, function (result, status) {
      if (status !== kakao.maps.services.Status.OK) {
        return;
      }

      position = new kakao.maps.LatLng(result[0].y, result[0].x);
      marker.setPosition(position);
      map.setCenter(position);
    });
  });
});
