<template>
	<view class="container">
		<view class="box">
			<view class="pix-container" @click="goto('/mainpkg/public_zone_detail/public_zone_detail')">
				<view class="tip">
					<text class="title">一期</text>
					<text class="area">建筑面积：{{}} m^2</text>
				</view>
			
				<image src="/static/one.png" class="pix"></image>
			</view>
			<view class="pix-container" @click="goto('/mainpkg/public_zone_detail/public_zone_detail')">
				<view class="tip">
					<text class="title">二期</text>
					<text class="area">建筑面积：{{}} m^2</text>
				</view>
				<image src="/static/two.png" class="pix"></image>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				
			};
		},
		methods:{
			goto(url){
				uni.navigateTo({
					url:url
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
.container{
	padding: 20rpx 30rpx;
	.box {
		display: flex;
		flex-direction: row;
		justify-content: space-around;
	
		.pix-container {
			.tip {
				position: absolute;
				display: flex;
				flex-direction: column;
				color: #FFFFFF;
				text-align: center;
				margin-left:60rpx ;
				margin-top:89rpx ;
				.title {
					font-size: 48rpx;
					font-weight: bold;
				}
	
				.area {
					margin-top: 20rpx;
					font-size: 24rpx;
					font-weight: 500;
				}
			}
	
			.pix {
				width: 335rpx;
				height: 260rpx;
			}
		}
	}
	
}
</style>
