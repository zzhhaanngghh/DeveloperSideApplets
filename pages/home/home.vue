<template>
	<view>
		<u-navbar title="个人中心">
			<view slot="left">
				<view>
				<text class="selected-text">{{ building }}&#8595;</text>
				</view>
				<u-icon name="arrow-down"></u-icon>
			</view>
		</u-navbar>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				building: '轻松之都'
			};
		}
	}
</script>

<style lang="scss" scoped>
		.left{
			display: flex;
			flex-direction: row;
		}
</style>
